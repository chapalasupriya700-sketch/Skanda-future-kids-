// Real Web Bluetooth ESC/POS thermal printer utility (zero simulated connections).
import { makeEscPosRasterBytes } from './escPosRaster.ts';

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
export async function sendEscPosReceipt(printer: ConnectedPrinter, receiptText: string, paperWidth: '58mm' | '80mm'): Promise<void> {
  const bytes = makeEscPosRasterBytes(receiptText, paperWidth === '58mm' ? 384 : 576);
  // 20-byte payloads work with the default BLE ATT MTU (23 bytes),
  // avoiding oversized writes on printers that do not negotiate a larger MTU.
  for (let offset = 0; offset < bytes.length; offset += 20) {
    const chunk = bytes.slice(offset, offset + 20);
    if (printer.characteristic.properties.writeWithoutResponse && printer.characteristic.writeValueWithoutResponse) {
      await printer.characteristic.writeValueWithoutResponse(chunk);
    } else {
      await printer.characteristic.writeValue(chunk);
    }
    await new Promise((resolve) => setTimeout(resolve, 12));
  }
}
export function downloadReceiptTxt(filename: string, text: string): void {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
