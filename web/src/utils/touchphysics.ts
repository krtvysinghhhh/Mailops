export class TouchPhysics {
  static computeVelocity(startX: number, endX: number, durationMs: number): number {
    return (endX - startX) / Math.max(1, durationMs);
  }
}
