export class KeyringExportTool {
  static formatExport(data: object): string {
    return JSON.stringify({ version: '1.0', exportedAt: new Date().toISOString(), data });
  }
}
