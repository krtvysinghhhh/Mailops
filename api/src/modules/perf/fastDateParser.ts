export class FastDateParser {
  static parseRfc2822(dateStr: string): number {
    const parsed = Date.parse(dateStr);
    return isNaN(parsed) ? Date.now() : parsed;
  }
}
