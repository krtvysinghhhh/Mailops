export class ImapNotifyEngine {
  static formatNotification(folder: string, uid: number): string { return `* NOTIFY (Mailbox ${folder} (MessageNew ${uid}))`; }
}
