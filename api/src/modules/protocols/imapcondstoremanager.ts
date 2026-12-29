export class ImapCondstoreManager {
  private highestModSeq = 1000;
  nextModSeq(): number { return ++this.highestModSeq; }
}
