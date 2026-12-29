export interface QuarantineRecord { id: string; filename: string; reason: string; timestamp: number; }
export class AttachmentQuarantine {
  private records: QuarantineRecord[] = [];
  quarantine(filename: string, reason: string): QuarantineRecord {
    const record = { id: String(Date.now()), filename, reason, timestamp: Date.now() };
    this.records.push(record);
    return record;
  }
}
