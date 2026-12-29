export class ZeroDaySignatureScanner {
  static isSuspiciousPdf(content: string): boolean {
    return content.includes('/JavaScript') || content.includes('/Launch') || content.includes('/EmbeddedFile');
  }
}
