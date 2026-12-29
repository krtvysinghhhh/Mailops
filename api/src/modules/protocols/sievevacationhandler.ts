export class SieveVacationHandler {
  private static replied = new Map<string, number>();
  static shouldReply(sender: string, days = 7): boolean {
    const last = this.replied.get(sender.toLowerCase()) || 0;
    if (Date.now() - last < days * 86400000) return false;
    this.replied.set(sender.toLowerCase(), Date.now());
    return true;
  }
}
