export class ArrayBufferChunkPool {
  private pool: Uint8Array[] = [];
  constructor(private chunkSize = 64 * 1024, private maxPoolSize = 32) {}
  acquire(): Uint8Array { return this.pool.pop() || new Uint8Array(this.chunkSize); }
  release(chunk: Uint8Array): void {
    if (chunk.length === this.chunkSize && this.pool.length < this.maxPoolSize) {
      chunk.fill(0);
      this.pool.push(chunk);
    }
  }
  poolCount(): number { return this.pool.length; }
}
