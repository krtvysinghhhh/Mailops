export class RequestCoalescer {
  private inFlight = new Map<string, Promise<any>>();
  coalesce<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
    const existing = this.inFlight.get(key);
    if (existing) return existing;
    const promise = fetcher().finally(() => this.inFlight.delete(key));
    this.inFlight.set(key, promise);
    return promise;
  }
  activeCount(): number { return this.inFlight.size; }
}
