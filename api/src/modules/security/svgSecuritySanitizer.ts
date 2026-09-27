export class SvgSecuritySanitizer {
  static sanitize(svgContent: string): string {
    return svgContent
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
      .replace(/on\w+="[^"]*"/gi, '');
  }
}
