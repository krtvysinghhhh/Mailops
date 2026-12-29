export class ImapSpecialUse {
  static getAttributes(folder: string): string[] {
    const f = folder.toLowerCase();
    if (f === 'inbox') return ['\\Inbox'];
    if (f === 'sent') return ['\\Sent'];
    if (f === 'trash') return ['\\Trash'];
    if (f === 'drafts') return ['\\Drafts'];
    if (f === 'archive') return ['\\Archive'];
    return [];
  }
}
