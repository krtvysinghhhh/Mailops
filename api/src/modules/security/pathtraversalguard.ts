export class PathTraversalGuard {
  static sanitizeFilename(filename: string): string {
    return filename.replace(/\.\./g, '').replace(/[/\\]/g, '_').trim();
  }
}
