export class ImapUidPlusHandler {
  static formatAppendUid(uidValidity: number, uid: number): string { return `[APPENDUID ${uidValidity} ${uid}]`; }
}
