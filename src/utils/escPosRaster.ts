/**
 * Render receipt text as ESC/POS raster rows.
 * Rendering Telugu in the Android/WebView canvas avoids relying on the
 * printer's limited built-in character code pages.
 */
export function makeEscPosRasterBytes(text: string, widthDots: 384 | 576): Uint8Array {
  if (typeof document === 'undefined') {
    throw new Error('Raster printing needs the app screen. Open the installed Android app and retry.');
  }

  const canvas = document.createElement('canvas');
  canvas.width = widthDots;
  canvas.height = 36;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Could not prepare the printer image.');

  const font = '22px "Noto Sans Telugu", "Noto Sans", "Arial", sans-serif';
  ctx.font = font;
  ctx.textBaseline = 'top';

  const maxTextWidth = widthDots - 12;
  const lines: string[] = [];
  for (const paragraph of text.replace(/\r/g, '').split('\n')) {
    if (!paragraph) {
      lines.push('');
      continue;
    }
    let line = '';
    for (const word of paragraph.split(/\s+/)) {
      if (!word) continue;
      const candidate = line ? line + ' ' + word : word;
      if (ctx.measureText(candidate).width <= maxTextWidth) {
        line = candidate;
        continue;
      }
      if (line) lines.push(line);
      line = '';
      // Break unusually long words by Unicode code point, not UTF-16 unit.
      for (const char of Array.from(word)) {
        const next = line + char;
        if (line && ctx.measureText(next).width > maxTextWidth) {
          lines.push(line);
          line = char;
        } else {
          line = next;
        }
      }
    }
    if (line) lines.push(line);
  }

  const widthBytes = widthDots / 8;
  const chunks: Uint8Array[] = [new Uint8Array([0x1b, 0x40])];
  for (const line of lines) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, widthDots, canvas.height);
    if (line) {
      ctx.fillStyle = '#000000';
      ctx.font = font;
      ctx.fillText(line, 4, 4, maxTextWidth);
    }
    const pixels = ctx.getImageData(0, 0, widthDots, canvas.height).data;
    const raster = new Uint8Array(widthBytes * canvas.height);
    for (let y = 0; y < canvas.height; y++) {
      for (let x = 0; x < widthDots; x++) {
        const p = (y * widthDots + x) * 4;
        const luminance = (pixels[p] * 299 + pixels[p + 1] * 587 + pixels[p + 2] * 114) / 1000;
        if (pixels[p + 3] > 0 && luminance < 160) {
          raster[y * widthBytes + (x >> 3)] |= 0x80 >> (x & 7);
        }
      }
    }
    // GS v 0 raster image: width in bytes and height in dots, little-endian.
    const header = new Uint8Array([
      0x1d, 0x76, 0x30, 0x00,
      widthBytes & 0xff, (widthBytes >> 8) & 0xff,
      canvas.height & 0xff, (canvas.height >> 8) & 0xff,
    ]);
    chunks.push(header, raster, new Uint8Array([0x0a]));
  }
  chunks.push(new Uint8Array([0x0a, 0x0a, 0x1d, 0x56, 0x42, 0x00]));
  const totalLength = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
  const result = new Uint8Array(totalLength);
  let offset = 0;
  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.length;
  }
  return result;
}
