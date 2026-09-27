export class MeetingConflictResolver {
  static suggestAlternative(conflictStart: Date): Date {
    const nextSlot = new Date(conflictStart);
    nextSlot.setHours(nextSlot.getHours() + 1);
    return nextSlot;
  }
}
