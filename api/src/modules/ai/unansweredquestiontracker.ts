export class UnansweredQuestionTracker {
  static extractQuestions(text: string): string[] {
    return text.split(/[.!?]+/).map(s => s.trim()).filter(s => s.endsWith('?') || s.toLowerCase().startsWith('could you') || s.toLowerCase().startsWith('would you'));
  }
}
