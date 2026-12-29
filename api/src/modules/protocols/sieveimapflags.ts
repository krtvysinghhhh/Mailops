export class SieveImapFlags {
  static applyFlag(flags: Set<string>, action: 'add' | 'set' | 'remove', flag: string): void {
    if (action === 'set') { flags.clear(); flags.add(flag); }
    else if (action === 'add') flags.add(flag);
    else if (action === 'remove') flags.delete(flag);
  }
}
