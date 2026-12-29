export class JsonFastCodec {
  static stringify(obj: any): string { return JSON.stringify(obj); }
  static parse<T>(jsonStr: string, fallback: T): T {
    try { return JSON.parse(jsonStr) as T; } catch { return fallback; }
  }
}
