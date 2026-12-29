export class ConflictDetector {
  static hasConflict(existing: { start: number; end: number }[], proposed: { start: number; end: number }): boolean {
    return existing.some(e => proposed.start < e.end && proposed.end > e.start);
  }
}
