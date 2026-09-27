export class MorningBriefingCompiler {
  static generate(unreadCount: number, highPriorityCount: number, meetingsToday: number): string {
    return `Good morning! You have ${unreadCount} unread emails, ${highPriorityCount} high-priority action items, and ${meetingsToday} scheduled meetings today.`;
  }
}
