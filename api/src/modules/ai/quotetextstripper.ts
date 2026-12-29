export class QuoteTextStripper {
  static strip(text: string): string {
    return text.split('\n').filter(line => !line.trim().startsWith('>')).join('\n').trim();
  }
}
