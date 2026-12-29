export class SearchQueryHistory {
  private static KEY = 'mailops_recent_searches';
  static getRecent(): string[] {
    try {
      const raw = localStorage.getItem(this.KEY);
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  }
  static saveQuery(q: string): void {
    try {
      const list = [q, ...this.getRecent().filter(item => item !== q)].slice(0, 5);
      localStorage.setItem(this.KEY, JSON.stringify(list));
    } catch {}
  }
}
