export class SieveSpamTest {
  static compareScore(headerScore: number, threshold: number): boolean { return headerScore >= threshold; }
}
