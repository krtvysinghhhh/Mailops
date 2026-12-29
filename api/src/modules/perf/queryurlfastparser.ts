export class QueryUrlFastParser {
  static parse(query: string): Record<string, string> {
    const result: Record<string, string> = {};
    if (!query) return result;
    const raw = query.startsWith('?') ? query.slice(1) : query;
    for (const p of raw.split('&')) {
      const [k, v] = p.split('=');
      if (k) result[decodeURIComponent(k)] = v ? decodeURIComponent(v) : '';
    }
    return result;
  }
}
