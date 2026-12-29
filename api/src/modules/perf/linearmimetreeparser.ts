export class LinearMimeTreeParser {
  static parsePartsCount(raw: string, boundary: string): number {
    if (!boundary) return 1;
    return Math.max(1, raw.split(`--${boundary}`).length - 2);
  }
}
