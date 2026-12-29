export class IndexedDbBatcher<T> {
  private queue: T[] = [];
  add(item: T): void { this.queue.push(item); }
  flush(): T[] {
    const items = [...this.queue];
    this.queue = [];
    return items;
  }
}
