export class EmlDownloadGenerator {
  static download(filename: string, emlContent: string): void {
    if (typeof document === 'undefined') return;
    const blob = new Blob([emlContent], { type: 'message/rfc822' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  }
}
