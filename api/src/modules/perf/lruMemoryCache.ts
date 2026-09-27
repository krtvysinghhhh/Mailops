export class LRUMemoryCache<K, V> {
  private cache = new Map<K, { value: V; expiresAt: number }>();
  constructor(private capacity = 1000, private defaultTtlMs = 60000) {}
  get(key: K): V | undefined {
    const item = this.cache.get(key);
    if (!item) return undefined;
    if (Date.now() > item.expiresAt) { this.cache.delete(key); return undefined; }
    this.cache.delete(key);
    this.cache.set(key, item);
    return item.value;
  }
  set(key: K, value: V, ttlMs = this.defaultTtlMs): void {
    if (this.cache.has(key)) this.cache.delete(key);
    else if (this.cache.size >= this.capacity) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey !== undefined) this.cache.delete(firstKey);
    }
    this.cache.set(key, { value, expiresAt: Date.now() + ttlMs });
  }
  clear(): void { this.cache.clear(); }
  size(): number { return this.cache.size; }
}
