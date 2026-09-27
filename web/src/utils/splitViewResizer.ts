export class SplitViewResizer {
  private static KEY = 'mailops_split_widths';
  static getWidths(): { sidebar: number; list: number } {
    try {
      const raw = localStorage.getItem(this.KEY);
      return raw ? JSON.parse(raw) : { sidebar: 240, list: 360 };
    } catch { return { sidebar: 240, list: 360 }; }
  }
}
