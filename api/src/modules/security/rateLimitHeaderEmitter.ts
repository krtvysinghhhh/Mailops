export class RateLimitHeaderEmitter {
  static getHeaders(limit: number, remaining: number, resetSec: number): Record<string, string> {
    return {
      'X-RateLimit-Limit': String(limit),
      'X-RateLimit-Remaining': String(Math.max(0, remaining)),
      'X-RateLimit-Reset': String(resetSec)
    };
  }
}
