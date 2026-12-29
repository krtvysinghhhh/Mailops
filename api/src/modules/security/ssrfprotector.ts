export class SsrfProtector {
  private static PRIVATE_RANGES = ['127.0.0.1', 'localhost', '10.', '192.168.', '172.16.', '169.254.'];
  static isUrlSafe(urlStr: string): boolean {
    try {
      const url = new URL(urlStr);
      if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
      for (const range of this.PRIVATE_RANGES) {
        if (url.hostname.startsWith(range) || url.hostname === range) return false;
      }
      return true;
    } catch {
      return false;
    }
  }
}
