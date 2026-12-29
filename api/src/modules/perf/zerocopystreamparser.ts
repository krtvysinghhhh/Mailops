export class ZeroCopyStreamParser {
  static scanBoundary(chunk: Uint8Array, boundary: Uint8Array): number {
    if (chunk.length < boundary.length) return -1;
    for (let i = 0; i <= chunk.length - boundary.length; i++) {
      let match = true;
      for (let j = 0; j < boundary.length; j++) {
        if (chunk[i + j] !== boundary[j]) { match = false; break; }
      }
      if (match) return i;
    }
    return -1;
  }
}
