export class EmailSizeLimiter {
  constructor(private maxBytes = 25 * 1024 * 1024) {}
  isWithinLimit(currentBytes: number): boolean { return currentBytes <= this.maxBytes; }
}
