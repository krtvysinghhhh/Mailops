export class AuditLogIntegrityHasher {
  static async linkRecord(prevHash: string, recordData: string): Promise<string> {
    const combined = prevHash + ':' + recordData;
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(combined));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
}
