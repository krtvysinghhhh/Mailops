export class DomNodeRecycler {
  private pool: HTMLElement[] = [];
  acquire(tag = 'div'): HTMLElement {
    if (this.pool.length > 0) return this.pool.pop()!;
    return typeof document !== 'undefined' ? document.createElement(tag) : ({} as any);
  }
  release(node: HTMLElement): void { if (this.pool.length < 50) this.pool.push(node); }
}
