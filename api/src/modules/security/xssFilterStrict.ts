export class XssFilterStrict {
  static filter(html: string): string {
    return html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '').replace(/onerror\s*=\s*["'][^"']*["']/gi, '');
  }
}
