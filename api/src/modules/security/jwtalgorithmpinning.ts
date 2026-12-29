export class JwtAlgorithmPinning {
  private static ALLOWED = ['RS256', 'ES256', 'HS256'];
  static isAllowed(alg: string): boolean { return this.ALLOWED.includes(alg.toUpperCase()); }
}
