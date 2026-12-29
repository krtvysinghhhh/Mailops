export class TokenBucketOptimized {
  private tokens: number;
  private lastRefill: number;
  constructor(private capacity = 100, private refillRatePerSec = 10) {
    this.tokens = capacity;
    this.lastRefill = Date.now();
  }
  consume(amount = 1): boolean {
    const now = Date.now();
    const elapsedSec = (now - this.lastRefill) / 1000;
    this.tokens = Math.min(this.capacity, this.tokens + elapsedSec * this.refillRatePerSec);
    this.lastRefill = now;
    if (this.tokens >= amount) { this.tokens -= amount; return true; }
    return false;
  }
}
