export class MeetingNotesFormatter {
  static format(title: string, notes: string[]): string {
    return `# Meeting Notes: ${title}\n\n## Key Points\n${notes.map(n => '- ' + n).join('\n')}`;
  }
}
