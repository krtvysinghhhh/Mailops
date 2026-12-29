export class AdaptiveSyncThrottler {
  static getIntervalMs(isOnline: boolean, unreadCount: number): number {
    if (!isOnline) return 60000;
    return unreadCount > 10 ? 5000 : 15000;
  }
}
