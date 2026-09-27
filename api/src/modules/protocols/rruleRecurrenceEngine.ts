export class RruleRecurrenceEngine {
  static getOccurrences(dtStart: Date, frequency: 'DAILY' | 'WEEKLY' | 'MONTHLY', count = 5): Date[] {
    const dates: Date[] = [];
    for (let i = 0; i < count; i++) {
      const d = new Date(dtStart);
      if (frequency === 'DAILY') d.setDate(d.getDate() + i);
      else if (frequency === 'WEEKLY') d.setDate(d.getDate() + (i * 7));
      else if (frequency === 'MONTHLY') d.setMonth(d.getMonth() + i);
      dates.push(d);
    }
    return dates;
  }
}
