export class FollowUpDeadlinePredictor {
  static predict(text: string): Date {
    const d = new Date();
    if (text.toLowerCase().includes('tomorrow')) d.setDate(d.getDate() + 1);
    else if (text.toLowerCase().includes('next week')) d.setDate(d.getDate() + 7);
    else d.setDate(d.getDate() + 3);
    return d;
  }
}
