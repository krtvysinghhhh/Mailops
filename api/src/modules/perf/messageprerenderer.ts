export class MessagePreRenderer {
  static createSnippet(html: string, maxLen = 120): string {
    const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    return text.length > maxLen ? text.slice(0, maxLen) + '...' : text;
  }
}
