export class CspHeaderBuilder {
  static build(nonce: string): string {
    return `default-src 'self'; script-src 'self' 'nonce-${nonce}'; object-src 'none'; frame-ancestors 'none';`;
  }
}
