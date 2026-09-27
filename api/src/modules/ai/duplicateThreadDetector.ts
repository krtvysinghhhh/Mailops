export class DuplicateThreadDetector {
  static areSimilar(sub1: string, sub2: string): boolean {
    const s1 = sub1.toLowerCase().replace(/re:\s*|fwd:\s*/gi, '').trim();
    const s2 = sub2.toLowerCase().replace(/re:\s*|fwd:\s*/gi, '').trim();
    return s1 === s2;
  }
}
