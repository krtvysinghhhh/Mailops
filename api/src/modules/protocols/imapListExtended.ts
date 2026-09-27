export class ImapListExtended {
  static formatListResponse(folder: string, unread: number, total: number): string {
    return `* LIST () "/" "${folder}" (MESSAGES ${total} UNSEEN ${unread})`;
  }
}
