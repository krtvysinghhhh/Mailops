export class NewsletterDigestCompiler {
  static compile(newsletters: { sender: string; title: string; summary: string }[]): string {
    return newsletters.map(n => `### ${n.title} (${n.sender})\n${n.summary}`).join('\n\n');
  }
}
