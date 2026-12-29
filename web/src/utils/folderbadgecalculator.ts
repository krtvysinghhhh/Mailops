export class FolderBadgeCalculator {
  static calculate(counts: Record<string, number>): number {
    return Object.values(counts).reduce((acc, c) => acc + c, 0);
  }
}
