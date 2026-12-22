// Real Web Bluetooth ESC/POS thermal printer utility (zero simulated connections).

const PRINTER_SERVICE_UUIDS = [
  '000018f0-0000-1000-8000-00805f9b34fb',
  '0000ff00-0000-1000-8000-00805f9b34fb',
  'e7810a71-73ae-499d-8c15-faa9aef0c3f2',
  '49535343-fe7d-4ae5-8fa9-9fafd205e455',
];

interface BluetoothDeviceLike {
  name?: string;
  gatt?: {
    connected: boolean;
    connect: () => Promise<{
      getPrimaryServices: () => Promise<Array<{
        getCharacteristics: () => Promise<Array<{
          properties: { write?: boolean; writeWithoutResponse?: boolean };
          writeValue: (value: BufferSource) => Promise<void>;
          writeValueWithoutResponse?: (value: BufferSource) => Promise<void>;
        }>>;
      }>>;
    }>;
    disconnect: () => void;
  };
}
interface WritableCharacteristic {
  properties: { write?: boolean; writeWithoutResponse?: boolean };
  writeValue: (value: BufferSource) => Promise<void>;
  writeValueWithoutResponse?: (value: BufferSource) => Promise<void>;
}
export interface ConnectedPrinter {
  name: string;
  device: BluetoothDeviceLike;
  characteristic: WritableCharacteristic;
}
export function isWebBluetoothSupported(): boolean {
  return typeof navigator !== 'undefined' &&
    'bluetooth' in navigator &&
    typeof (navigator as unknown as { bluetooth?: { requestDevice?: unknown } }).bluetooth?.requestDevice === 'function';
}
export async function connectBluetoothPrinter(): Promise<ConnectedPrinter> {
  if (!isWebBluetoothSupported()) {
    throw new Error('Web Bluetooth is unavailable in this browser. This connection supports BLE printers only; Classic Bluetooth SPP printers need the Android app connection. Use Print / Save PDF for normal system printers.');
  }
  const bt = (navigator as unknown as { bluetooth: { requestDevice: (opts: { acceptAllDevices: boolean; optionalServices: string[] }) => Promise<BluetoothDeviceLike> } }).bluetooth;
  const device = await bt.requestDevice({ acceptAllDevices: true, optionalServices: PRINTER_SERVICE_UUIDS });
  if (!device.gatt) throw new Error('Selected printer does not support BLE GATT. If it is a Classic Bluetooth printer, use the Android Bluetooth option.');
  const server = await device.gatt.connect();
  const services = await server.getPrimaryServices();
  let foundChar: WritableCharacteristic | null = null;
  for (const service of services) {
    try {
      for (const ch of await service.getCharacteristics()) {
        if (ch.properties.writeWithoutResponse || ch.properties.write) { foundChar = ch; break; }
      }
      if (foundChar) break;
    } catch { /* Skip protected services. */ }
  }
  if (!foundChar) {
    device.gatt.disconnect();
    throw new Error('This device does not expose a writable BLE print service. Try Android Classic Bluetooth for paired SPP printers, or Print / Save PDF.');
  }
  return { name: device.name || 'Bluetooth POS Printer', device, characteristic: foundChar };
}
export function disconnectBluetoothPrinter(printer: ConnectedPrinter | null): void {
  try { if (printer?.device.gatt?.connected) printer.device.gatt.disconnect(); } catch { /* Ignore disconnect errors. */ }
}
function encodeEscPosText(text: string, widthChars: 32 | 48): Uint8Array {
  if (/[^\x20-\x7E\n\r\t]/.test(text)) {
    throw new Error('ఈ POS text mode Telugu అక్షరాలను print చేయదు. Telugu content తొలగిపోకుండా printing ఆపబడింది. Telugu కోసం image/raster printing support అవసరం; A4/A5 Print / Save PDF వాడండి.');
  }
  const lines = wrapText(text, widthChars);
  return new Uint8Array([0x1b, 0x40, ...new TextEncoder().encode(lines + '\n\n\n'), 0x1d, 0x56, 0x42, 0x00]);
}
function wrapText(text: string, maxCols: number): string {
  const out: string[] = [];
  for (const rawLine of text.split('\n')) {
    const trimmed = rawLine.trimEnd();
    if (trimmed.length <= maxCols) { out.push(trimmed); continue; }
    const words = trimmed.split(/\s+/);
    let current = '';
    for (const word of words) {
      if (!current) current = word.slice(0, maxCols);
      else if (current.length + 1 + word.length <= maxCols) current += ' ' + word;
      else { out.push(current); current = word.slice(0, maxCols); }
    }
    if (current) out.push(current);
  }
  return out.join('\n');
}
export async function sendEscPosReceipt(printer: ConnectedPrinter, receiptText: string, paperWidth: '58mm' | '80mm'): Promise<void> {
  const bytes = encodeEscPosText(receiptText, paperWidth === '58mm' ? 32 : 48);
  for (let offset = 0; offset < bytes.length; offset += 100) {
    const chunk = bytes.slice(offset, offset + 100);
    if (printer.characteristic.properties.writeWithoutResponse && printer.characteristic.writeValueWithoutResponse) await printer.characteristic.writeValueWithoutResponse(chunk);
    else await printer.characteristic.writeValue(chunk);
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
}
export function downloadReceiptTxt(filename: string, text: string): void {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
