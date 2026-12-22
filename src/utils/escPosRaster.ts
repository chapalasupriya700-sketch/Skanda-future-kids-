/**
 * Render Telugu/English receipt text as ESC/POS raster data.
 * One bitmap contains all wrapped lines, so Telugu vowel signs and
 * conjuncts are drawn together instead of being split across raster rows.
 */
export function makeEscPosRasterBytes(text: string, widthDots: 384 | 576): Uint8Array {
  if (typeof document === 'undefined') {
    throw new Error('Raster printing needs the app screen. Open the installed Android app and retry.');
  }

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Could not prepare the printer image.');

  const font = '22px "Noto Sans Telugu", "Noto Sans", "Nirmala UI", Arial, sans-serif';
  const lineHeight = 32;
  const maxTextWidth = widthDots - 16;
  ctx.font = font;

  const segment = (value: string): string[] => {
    const Segmenter = (Intl as unknown as {
      Segmenter?: new (locale?: string, options?: { granularity: 'grapheme' }) => {
        segment: (input: string) => Iterable<{ segment: string }>;
      };
    }).Segmenter;
    if (Segmenter) return Array.from(new Segmenter('te', { granularity: 'grapheme' }).segment(value), part => part.segment);
    return Array.from(value);
  };

  const lines: string[] = [];
  for (const paragraph of text.replace(/\r/g, '').split('\n')) {
    if (!paragraph) {
      lines.push('');
      continue;
    }
    let line = '';
    for (const word of paragraph.trim().split(/\s+/)) {
      const candidate = line ? line + ' ' + word : word;
      if (ctx.measureText(candidate).width <= maxTextWidth) {
        line = candidate;
        continue;
      }
      if (line) lines.push(line);
      line = '';
      for (const cluster of segment(word)) {
        const next = line + cluster;
        if (line && ctx.measureText(next).width > maxTextWidth) {
          lines.push(line);
          line = cluster;
        } else {
          line = next;
        }
      }
    }
    if (line) lines.push(line);
  }

  if (lines.length === 0) lines.push('');
  const widthBytes = widthDots / 8;
  const contentHeight = lines.length * lineHeight + 8;
  if (contentHeight > 60000) throw new Error('Receipt is too long for one thermal print job. Print one lesson or section at a time.');

  canvas.width = widthDots;
  canvas.height = contentHeight;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.font = font;
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#000000';
  lines.forEach((line, index) => {
    if (line) ctx.fillText(line, 4, 4 + index * lineHeight, maxTextWidth);
  });

  const pixels = ctx.getImageData(0, 0, widthDots, contentHeight).data;
  const raster = new Uint8Array(widthBytes * contentHeight);
  for (let y = 0; y < contentHeight; y++) {
    for (let x = 0; x < widthDots; x++) {
      const p = (y * widthDots + x) * 4;
      const luminance = (pixels[p] * 299 + pixels[p + 1] * 587 + pixels[p + 2] * 114) / 1000;
      if (pixels[p + 3] > 0 && luminance < 160) {
        raster[y * widthBytes + (x >> 3)] |= 0x80 >> (x & 7);
      }
    }
  }

  // ESC @ initializes the printer; GS v 0 sends one full-width bitmap.
  const header = new Uint8Array([
    0x1b, 0x40,
    0x1d, 0x76, 0x30, 0x00,
    widthBytes & 0xff, (widthBytes >> 8) & 0xff,
    contentHeight & 0xff, (contentHeight >> 8) & 0xff,
  ]);
  const footer = new Uint8Array([0x0a, 0x0a, 0x1d, 0x56, 0x42, 0x00]);
  const result = new Uint8Array(header.length + raster.length + footer.length);
  result.set(header, 0);
  result.set(raster, header.length);
  result.set(footer, header.length + raster.length);
  return result;
}
