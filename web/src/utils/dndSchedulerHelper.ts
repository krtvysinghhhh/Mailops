export class DndSchedulerHelper {
  static isDndActive(startHour: number, endHour: number): boolean {
    const current = new Date().getHours();
    return current >= startHour || current < endHour;
  }
}
