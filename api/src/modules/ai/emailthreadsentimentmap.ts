export class EmailThreadSentimentMap {
  private map = new Map<string, number>();
  record(sender: string, score: number): void { this.map.set(sender, score); }
}
