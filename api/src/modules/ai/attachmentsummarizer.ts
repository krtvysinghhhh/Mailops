export class AttachmentSummarizer {
  static summarizeCsv(csvContent: string): { rows: number; columns: string[] } {
    const lines = csvContent.trim().split('\n');
    return { rows: Math.max(0, lines.length - 1), columns: lines[0] ? lines[0].split(',') : [] };
  }
}
