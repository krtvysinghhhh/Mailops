export class RawHeadersFormatter {
  static format(raw: string): string[] {
    return raw.split('\n').map(l => l.trim()).filter(Boolean);
  }
}
