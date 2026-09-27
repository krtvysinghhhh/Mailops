export class ClipboardToastHelper {
  static async copyText(text: string): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch { return false; }
  }
}
