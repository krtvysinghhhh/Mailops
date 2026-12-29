export class HomographDetector {
  static isSuspicious(domain: string): boolean {
    if (domain.startsWith('xn--')) return true;
    for (let i = 0; i < domain.length; i++) {
      const code = domain.charCodeAt(i);
      if (code > 127 && (code < 0x00A0 || code > 0x024F)) return true;
    }
    return false;
  }
}
