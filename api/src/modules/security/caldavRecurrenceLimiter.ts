export class CaldavRecurrenceLimiter {
  static capInstances(count: number, maxAllowed = 365): number {
    return Math.min(count, maxAllowed);
  }
}
