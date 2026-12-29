export class SpamConfidenceScorer {
  static calculate(dkimPass: boolean, spfPass: boolean, spamWordsCount: number): number {
    let score = 0.0;
    if (!dkimPass) score += 0.4;
    if (!spfPass) score += 0.3;
    score += Math.min(0.3, spamWordsCount * 0.05);
    return Math.min(1.0, score);
  }
}
