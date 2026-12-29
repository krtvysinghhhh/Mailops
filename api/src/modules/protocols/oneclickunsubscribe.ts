export class OneClickUnsubscribe {
  static formatHeaders(unsubUrl: string): Record<string, string> {
    return { 'List-Unsubscribe': `<${unsubUrl}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' };
  }
}
