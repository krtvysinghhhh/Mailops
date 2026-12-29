export class VjournalSerializer {
  static serialize(uid: string, summary: string, body: string): string {
    return [`BEGIN:VJOURNAL`, `UID:${uid}`, `SUMMARY:${summary}`, `DESCRIPTION:${body}`, `END:VJOURNAL`].join('\r\n');
  }
}
