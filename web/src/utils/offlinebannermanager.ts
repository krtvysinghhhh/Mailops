export class OfflineBannerManager {
  static getStatusMessage(isOnline: boolean, retrySeconds: number): string {
    return isOnline ? 'Connected' : `Offline. Retrying in ${retrySeconds}s...`;
  }
}
