export class SentimentDictionaryFast {
  private static POSITIVE = new Set(['great', 'awesome', 'excellent', 'pleased', 'approved', 'verified']);
  private static NEGATIVE = new Set(['urgent', 'failed', 'error', 'broken', 'breach', 'rejected']);
  static scoreText(text: string): number {
    const words = text.toLowerCase().split(/\s+/);
    let score = 0;
    for (const w of words) {
      if (this.POSITIVE.has(w)) score += 1;
      else if (this.NEGATIVE.has(w)) score -= 1;
    }
    return score;
  }
}
