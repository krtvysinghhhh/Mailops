export interface DecisionRecord { id: string; decision: string; decider: string; timestamp: number; }
export class KeyDecisionLogger {
  private decisions: DecisionRecord[] = [];
  record(decision: string, decider: string): DecisionRecord {
    const d = { id: String(Date.now()), decision, decider, timestamp: Date.now() };
    this.decisions.push(d);
    return d;
  }
}
