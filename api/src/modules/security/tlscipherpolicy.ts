export class TlsCipherPolicy {
  private static MODERN_CIPHERS = ['TLS_AES_256_GCM_SHA384', 'TLS_CHACHA20_POLY1305_SHA256', 'TLS_AES_128_GCM_SHA256'];
  static isCipherModern(cipher: string): boolean { return this.MODERN_CIPHERS.includes(cipher); }
}
