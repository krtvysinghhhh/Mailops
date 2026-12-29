export class ColdOutreachScorer {
  static score(body: string): number {
    const lower = body.toLowerCase();
    let score = 0;
    if (lower.includes('quick 15 min') || lower.includes('synergy')) score += 40;
    if (lower.includes('scale your business') || lower.includes('lead generation')) score += 40;
    return Math.min(100, score);
  }
}
