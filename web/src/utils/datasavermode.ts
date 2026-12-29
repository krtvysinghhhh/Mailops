export class DataSaverMode {
  private static KEY = 'mailops_data_saver';
  static isEnabled(): boolean {
    try { return localStorage.getItem(this.KEY) === 'true'; } catch { return false; }
  }
}
