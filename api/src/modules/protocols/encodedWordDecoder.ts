export class EncodedWordDecoder {
  static decode(word: string): string {
    const match = word.match(/=\?([^?]+)\?([BQ])\?([^?]+)\?=/i);
    if (!match) return word;
    const [, , encoding, text] = match;
    if (encoding.toUpperCase() === 'B') {
      try { return decodeURIComponent(escape(atob(text))); } catch { return text; }
    }
    return text.replace(/_/g, ' ');
  }
}
