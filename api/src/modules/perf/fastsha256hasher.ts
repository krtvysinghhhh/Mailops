export class FastSha256Hasher {
  static async hash(data: string | Uint8Array): Promise<string> {
    const buffer = typeof data === 'string' ? new TextEncoder().encode(data) : data;
    const hashBuf = await crypto.subtle.digest('SHA-256', buffer as BufferSource);
    return Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
}
