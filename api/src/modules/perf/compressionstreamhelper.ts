export class CompressionStreamHelper {
  static async compressGzip(data: Uint8Array): Promise<Uint8Array> {
    if (typeof CompressionStream === 'undefined') return data;
    const stream = new ReadableStream({
      start(c) { c.enqueue(data); c.close(); }
    }).pipeThrough(new CompressionStream('gzip'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
}
