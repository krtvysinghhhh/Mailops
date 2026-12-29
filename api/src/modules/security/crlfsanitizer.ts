export class CrlfSanitizer {
  static sanitizeHeader(value: string): string {
    return value.replace(/[\r\n]/g, ' ').trim();
  }
}
