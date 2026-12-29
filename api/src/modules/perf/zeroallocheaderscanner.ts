export class ZeroAllocHeaderScanner {
  static findHeader(rawHeaders: string, headerName: string): string | null {
    const target = headerName.toLowerCase() + ':';
    for (const line of rawHeaders.split('\n')) {
      const trimmed = line.trim();
      if (trimmed.toLowerCase().startsWith(target)) return trimmed.slice(target.length).trim();
    }
    return null;
  }
}
