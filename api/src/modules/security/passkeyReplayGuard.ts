export class PasskeyReplayGuard {
  private static counters = new Map<string, number>();
  static verifyCounter(credentialId: string, counter: number): boolean {
    const last = this.counters.get(credentialId) || 0;
    if (counter <= last && counter !== 0) return false;
    this.counters.set(credentialId, counter);
    return true;
  }
}
