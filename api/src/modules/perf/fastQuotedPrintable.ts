export class FastQuotedPrintable {
  static decode(input: string): string {
    return input.replace(/=\r\n/g, '').replace(/=\n/g, '').replace(/=([0-9A-Fa-f]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
  }
}
