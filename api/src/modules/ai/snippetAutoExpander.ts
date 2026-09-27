export class SnippetAutoExpander {
  private static snippets: Record<string, string> = {
    '/intro': 'Hi, nice to connect with you! Looking forward to working together.',
    '/meet': 'Would you be open for a quick 15-minute sync this week?',
    '/cal': 'Here is my calendar booking link: https://cal.mailops.me'
  };
  static expand(text: string): string {
    return this.snippets[text.trim()] || text;
  }
}
