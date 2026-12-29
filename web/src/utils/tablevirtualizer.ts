export class TableVirtualizer {
  static getWindow(scrollTop: number, viewportHeight: number, rowHeight: number, totalCount: number): { start: number; end: number } {
    const start = Math.max(0, Math.floor(scrollTop / rowHeight) - 2);
    const end = Math.min(totalCount, Math.ceil((scrollTop + viewportHeight) / rowHeight) + 2);
    return { start, end };
  }
}
