// Real Web Bluetooth ESC/POS thermal printer utility (zero simulated connections).

const PRINTER_SERVICE_UUIDS = [
  '000018f0-0000-1000-8000-00805f9b34fb', // Standard BLE POS printer service
  '0000ff00-0000-1000-8000-00805f9b34fb', // Common ESC/POS Bluetooth thermal printers
  'e7810a71-73ae-499d-8c15-faa9aef0c3f2', // Star / generic serial BLE printers
  '49535343-fe7d-4ae5-8fa9-9fafd205e455', // Microchip RN4870 / POS serial service
];

interface BluetoothDeviceLike {
  name?: string;
  gatt?: {
    connected: boolean;
    connect: () => Promise<{
      getPrimaryServices: () => Promise<
        Array<{
          getCharacteristics: () => Promise<
            Array<{
              properties: { write?: boolean; writeWithoutResponse?: boolean };
              writeValue: (value: BufferSource) => Promise<void>;
              writeValueWithoutResponse?: (value: BufferSource) => Promise<void>;
            }>
          >;
        }>
      >;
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
  return (
    typeof navigator !== 'undefined' &&
    'bluetooth' in navigator &&
    typeof (navigator as unknown as { bluetooth?: { requestDevice?: unknown } }).bluetooth?.requestDevice === 'function'
  );
}

export async function connectBluetoothPrinter(): Promise<ConnectedPrinter> {
  if (!isWebBluetoothSupported()) {
    throw new Error(
      'Web Bluetooth is not available in this browser. Use Chrome/Edge on Android or Desktop, or click Print / Save PDF for system, Wi-Fi, and AirPrint printers.',
    );
  }

  const bt = (navigator as unknown as {
    bluetooth: {
      requestDevice: (opts: {
        acceptAllDevices: boolean;
        optionalServices: string[];
      }) => Promise<BluetoothDeviceLike>;
    };
  }).bluetooth;

  const device = await bt.requestDevice({
    acceptAllDevices: true,
    optionalServices: PRINTER_SERVICE_UUIDS,
  });

  if (!device.gatt) {
    throw new Error('Selected Bluetooth device does not support GATT printing.');
  }

  const server = await device.gatt.connect();
  const services = await server.getPrimaryServices();

  let foundChar: WritableCharacteristic | null = null;
  for (const service of services) {
    try {
      const chars = await service.getCharacteristics();
      for (const ch of chars) {
        if (ch.properties.writeWithoutResponse || ch.properties.write) {
          foundChar = ch;
          break;
        }
      }
      if (foundChar) break;
    } catch {
      // Skip protected/non-readable service
    }
  }

  if (!foundChar) {
    device.gatt.disconnect();
    throw new Error(
      'Connected device does not expose a writable thermal POS print characteristic. Try Print / Save PDF for standard wireless printers.',
    );
  }

  return {
    name: device.name || 'Bluetooth POS Printer',
    device,
    characteristic: foundChar,
  };
}

export function disconnectBluetoothPrinter(printer: ConnectedPrinter | null): void {
  try {
    if (printer?.device.gatt?.connected) {
      printer.device.gatt.disconnect();
    }
  } catch {
    // Ignore disconnect errors
  }
}

function encodeEscPosText(text: string, widthChars: 32 | 48): Uint8Array {
  // Replace non-ASCII glyphs gently so classic 8-bit ESC/POS receipt heads print readable lines.
  const lines = wrapText(text.replace(/[^\x20-\x7E\n]/g, ''), widthChars);
  const encoder = new TextEncoder();
  const init = [0x1b, 0x40]; // ESC @ initialize
  const body = Array.from(encoder.encode(lines + '\n\n\n'));
  const cut = [0x1d, 0x56, 0x42, 0x00]; // GS V B 0 partial cut (ignored if unsupported)
  return new Uint8Array([...init, ...body, ...cut]);
}

function wrapText(text: string, maxCols: number): string {
  const out: string[] = [];
  for (const rawLine of text.split('\n')) {
    const trimmed = rawLine.trimEnd();
    if (trimmed.length <= maxCols) {
      out.push(trimmed);
      continue;
    }
    const words = trimmed.split(/\s+/);
    let current = '';
    for (const word of words) {
      if (!current) {
        current = word.slice(0, maxCols);
      } else if (current.length + 1 + word.length <= maxCols) {
        current += ' ' + word;
      } else {
        out.push(current);
        current = word.slice(0, maxCols);
      }
    }
    if (current) out.push(current);
  }
  return out.join('\n');
}

export async function sendEscPosReceipt(
  printer: ConnectedPrinter,
  receiptText: string,
  paperWidth: '58mm' | '80mm',
): Promise<void> {
  const cols: 32 | 48 = paperWidth === '58mm' ? 32 : 48;
  const bytes = encodeEscPosText(receiptText, cols);
  const chunkSize = 100; // Safe BLE MTU write chunk

  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    const chunk = bytes.slice(offset, offset + chunkSize);
    if (printer.characteristic.properties.writeWithoutResponse && printer.characteristic.writeValueWithoutResponse) {
      await printer.characteristic.writeValueWithoutResponse(chunk);
    } else {
      await printer.characteristic.writeValue(chunk);
    }
    await new Promise((r) => setTimeout(r, 20));
  }
}

export function downloadReceiptTxt(filename: string, text: string): void {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
