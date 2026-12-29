export class CryptoKeyCache {
  private static keyCache = new Map<string, CryptoKey>();
  static get(keyId: string): CryptoKey | undefined { return this.keyCache.get(keyId); }
  static set(keyId: string, key: CryptoKey): void { this.keyCache.set(keyId, key); }
}
