export class AutoTagger {
  static tag(subject: string, body: string): string[] {
    const tags: string[] = [];
    const content = (subject + ' ' + body).toLowerCase();
    if (content.includes('invoice') || content.includes('payment')) tags.push('Finance');
    if (content.includes('contract') || content.includes('agreement')) tags.push('Legal');
    if (content.includes('pull request') || content.includes('commit') || content.includes('deploy')) tags.push('Engineering');
    return tags;
  }
}
