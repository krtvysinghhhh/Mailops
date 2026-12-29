export class DnsNegativeCache {
  private negCache = new Map<string, number>();
  constructor(private ttlMs = 30000) {}
  isBlocked(domain: string): boolean {
    const exp = this.negCache.get(domain.toLowerCase());
    if (!exp) return false;
    if (Date.now() > exp) { this.negCache.delete(domain.toLowerCase()); return false; }
    return true;
  }
  markNegative(domain: string): void { this.negCache.set(domain.toLowerCase(), Date.now() + this.ttlMs); }
}
