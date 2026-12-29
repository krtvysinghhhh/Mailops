export class ForwardingLoopGuard {
  static checkLoop(visitedHops: string[], nextHop: string, maxHops = 10): boolean {
    if (visitedHops.length >= maxHops) return true;
    return visitedHops.includes(nextHop.toLowerCase());
  }
}
