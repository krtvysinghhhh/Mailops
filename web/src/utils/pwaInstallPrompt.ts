export class PwaInstallPrompt {
  private static deferredPrompt: any = null;
  static setPrompt(e: any): void { this.deferredPrompt = e; }
  static async promptInstall(): Promise<boolean> {
    if (!this.deferredPrompt) return false;
    this.deferredPrompt.prompt();
    const res = await this.deferredPrompt.userChoice;
    this.deferredPrompt = null;
    return res.outcome === 'accepted';
  }
}
