export class MarkdownPreviewSanitizer {
  static sanitize(md: string): string {
    return md.replace(/<script[\s\S]*?<\/script>/gi, '');
  }
}
