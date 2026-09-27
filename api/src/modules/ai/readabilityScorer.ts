export class ReadabilityScorer {
  static score(text: string): number {
    const words = text.split(/\s+/).filter(Boolean).length;
    const sentences = text.split(/[.!?]+/).filter(Boolean).length || 1;
    return Math.max(0, Math.min(100, Math.round(206.835 - 1.015 * (words / sentences))));
  }
}
