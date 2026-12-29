export class ContactStrengthIndexer {
  static compute(sent: number, received: number): number {
    if (sent + received === 0) return 0;
    return Math.min(100, Math.round((Math.min(sent, received) / Math.max(sent, received, 1)) * 100));
  }
}
