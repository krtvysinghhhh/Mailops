export class SentimentTrajectoryTracker {
  static computeTrajectory(scores: number[]): 'improving' | 'declining' | 'stable' {
    if (scores.length < 2) return 'stable';
    const delta = scores[scores.length - 1] - scores[0];
    return delta > 0.3 ? 'improving' : delta < -0.3 ? 'declining' : 'stable';
  }
}
