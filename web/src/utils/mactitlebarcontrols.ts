export class MacTitleBarControls {
  static minimize(): void { if ((window as any).electronAPI) (window as any).electronAPI.minimize(); }
  static maximize(): void { if ((window as any).electronAPI) (window as any).electronAPI.maximize(); }
  static close(): void { if ((window as any).electronAPI) (window as any).electronAPI.close(); }
}
