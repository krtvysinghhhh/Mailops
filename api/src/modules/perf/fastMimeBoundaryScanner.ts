export class FastMimeBoundaryScanner {
  static extractBoundaries(body: string, boundary: string): string[] {
    const delimiter = `--${boundary}`;
    return body.split(delimiter).filter(part => part.trim().length > 0 && !part.startsWith('--'));
  }
}
