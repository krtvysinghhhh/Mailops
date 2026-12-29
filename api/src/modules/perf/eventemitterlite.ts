export class EventEmitterLite<T extends Record<string, any>> {
  private listeners = new Map<keyof T, Set<(data: any) => void>>();
  on<K extends keyof T>(event: K, handler: (data: T[K]) => void): () => void {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event)!.add(handler);
    return () => this.listeners.get(event)?.delete(handler);
  }
  emit<K extends keyof T>(event: K, data: T[K]): void {
    const set = this.listeners.get(event);
    if (set) for (const fn of set) fn(data);
  }
}
