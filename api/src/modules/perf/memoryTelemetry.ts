export class MemoryTelemetry {
  static getStats(): { heapUsedMb: number; rssMb: number } {
    if (typeof process !== 'undefined' && process.memoryUsage) {
      const mem = process.memoryUsage();
      return { heapUsedMb: Math.round((mem.heapUsed / 1024 / 1024) * 100) / 100, rssMb: Math.round((mem.rss / 1024 / 1024) * 100) / 100 };
    }
    return { heapUsedMb: 0, rssMb: 0 };
  }
}
