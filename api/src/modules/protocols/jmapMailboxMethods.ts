export class JmapMailboxMethods {
  static get(accountId: string): object { return { accountId, list: [{ id: 'inbox', name: 'Inbox' }] }; }
}
