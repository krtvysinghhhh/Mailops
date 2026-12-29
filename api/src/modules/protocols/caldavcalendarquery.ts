export class CaldavCalendarQuery {
  static extractTimeRange(xml: string): { start: string; end: string } | null {
    const startMatch = xml.match(/start="([^"]+)"/);
    const endMatch = xml.match(/end="([^"]+)"/);
    return startMatch && endMatch ? { start: startMatch[1], end: endMatch[1] } : null;
  }
}
