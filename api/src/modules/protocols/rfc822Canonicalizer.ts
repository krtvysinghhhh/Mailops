export class Rfc822Canonicalizer {
  static canonicalizeHeader(name: string, value: string): string {
    return `${name.toLowerCase().trim()}:${value.replace(/\s+/g, ' ').trim()}`;
  }
}
