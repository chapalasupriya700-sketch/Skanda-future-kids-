import { ThermalPrinter, bytesToBase64, type PrintTarget } from '@devlas/capacitor-thermal-printer';

function makeEscPosBytes(text: string, width: 32 | 48): Uint8Array {
  if (/[^\x20-\x7E\n\r\t]/.test(text)) {
    throw new Error('ఈ POS text mode Telugu అక్షరాలను print చేయదు. Telugu content తొలగిపోకుండా printing ఆపబడింది. Telugu కోసం image/raster printing support అవసరం; A4/A5 Print / Save PDF వాడండి.');
  }
  const lines: string[] = [];
  for (const raw of text.split('\n')) {
    let line = '';
    for (const word of raw.trim().split(/\s+/)) {
      if (!word) continue;
      if (!line) line = word.slice(0, width);
      else if (line.length + word.length + 1 <= width) line += ' ' + word;
      else { lines.push(line); line = word.slice(0, width); }
    }
    if (line) lines.push(line);
  }
  return new Uint8Array([0x1b, 0x40, ...new TextEncoder().encode(lines.join('\n') + '\n\n\n'), 0x1d, 0x56, 0x42, 0x00]);
}
export type NativePrintMode = 'bluetooth' | 'ble' | 'usb' | 'wifi';
export async function printNativeReceipt(mode: NativePrintMode, text: string, paperWidth: '58mm' | '80mm', host?: string): Promise<string> {
  const data = bytesToBase64(makeEscPosRasterBytes(text, paperWidth === '58mm' ? 384 : 576));
  let target: PrintTarget;
  if (mode === 'bluetooth') {
    const { devices } = await ThermalPrinter.list({ transport: 'bluetooth' });
    if (!devices.length) throw new Error('Paired Bluetooth printer not found. Pair it in Android Settings first.');
    const chosen = devices.length === 1 ? devices[0] : devices[Number(window.prompt(devices.map((d, i) => `${i + 1}. ${d.name || d.address}`).join('\n') + '\nEnter printer number:', '1')) - 1];
    if (!chosen?.address) throw new Error('No Bluetooth printer selected.');
    target = { transport: 'bluetooth', address: chosen.address };
  } else if (mode === 'ble') {
    const { devices } = await ThermalPrinter.scan({ transport: 'ble', timeoutMs: 8000 });
    if (!devices.length) throw new Error('BLE printer not found nearby.');
    const chosen = devices[0];
    if (!chosen.address) throw new Error('BLE printer address missing.');
    target = { transport: 'ble', address: chosen.address };
  } else if (mode === 'usb') {
    const { devices } = await ThermalPrinter.list({ transport: 'usb' });
    const chosen = devices.find(d => d.canPrint) || devices[0];
    if (!chosen?.vendorId || !chosen?.productId) throw new Error('USB printer not found. Connect it using a compatible OTG adapter.');
    target = { transport: 'usb', vendorId: chosen.vendorId, productId: chosen.productId };
  } else {
    if (!host) throw new Error('Wi-Fi printer IP address is required.');
    target = { transport: 'tcp', host, port: 9100 };
  }
  const permission = await ThermalPrinter.requestPermission(target);
  if (!permission.granted) throw new Error('Printer permission was not granted.');
  await ThermalPrinter.print({ ...target, data });
  return mode === 'wifi' ? `Sent to network printer ${host}` : 'Receipt sent to printer.';
}
