export class ImapObjectId {
  static generateMailboxId(domain: string, folderName: string): string {
    return `F${btoa(domain + ':' + folderName).replace(/=/g, '')}`;
  }
  static generateThreadId(threadRootId: string): string {
    return `T${threadRootId}`;
  }
}
