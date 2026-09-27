export class TempFileShredder {
  static shredBuffer(buf: Uint8Array): void {
    buf.fill(0x00);
    buf.fill(0xFF);
    if (typeof crypto !== 'undefined') crypto.getRandomValues(buf);
  }
}
