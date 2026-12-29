export class SessionRevocationBroadcaster {
  private static revoked = new Set<string>();
  static revoke(sessionId: string): void { this.revoked.add(sessionId); }
  static isRevoked(sessionId: string): boolean { return this.revoked.has(sessionId); }
}
