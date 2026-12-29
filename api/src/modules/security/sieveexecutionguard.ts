export class SieveExecutionGuard {
  private count = 0;
  constructor(private maxInstructions = 500) {}
  tick(): boolean {
    this.count++;
    return this.count <= this.maxInstructions;
  }
}
