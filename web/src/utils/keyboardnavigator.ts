export class KeyboardNavigator {
  static getAction(key: string, meta = false): string | null {
    if (key === 'j') return 'NEXT_EMAIL';
    if (key === 'k') return 'PREV_EMAIL';
    if (key === 'e') return 'ARCHIVE';
    if (key === '#') return 'DELETE';
    if (key === 'r') return 'REPLY';
    if (key === '/' && meta) return 'SEARCH';
    return null;
  }
}
