export class ThreadContextBuilder {
  static buildContext(messages: { sender: string; body: string }[], maxTokens = 2000): string {
    return messages.map(m => `From: ${m.sender}\n${m.body}`).join('\n---\n').slice(-maxTokens * 4);
  }
}
