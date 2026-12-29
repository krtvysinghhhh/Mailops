export interface EmailDelta { id: string; action: 'read' | 'archive' | 'star' | 'trash'; timestamp: number; }
export class OfflineDeltaResolver {
  static resolve(serverState: Record<string, boolean>, deltas: EmailDelta[]): Record<string, boolean> {
    const resolved = { ...serverState };
    const sorted = [...deltas].sort((a, b) => a.timestamp - b.timestamp);
    for (const d of sorted) if (d.action === 'read') resolved[d.id] = true;
    return resolved;
  }
}
