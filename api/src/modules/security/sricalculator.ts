export class SriCalculator {
  static async calculate(content: string): Promise<string> {
    const buf = await crypto.subtle.digest('SHA-384', new TextEncoder().encode(content));
    const b64 = btoa(String.fromCharCode(...new Uint8Array(buf)));
    return `sha384-${b64}`;
  }
}
