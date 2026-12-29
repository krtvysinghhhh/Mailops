export class BatteryAdaptiveSync {
  static calculateSyncInterval(batteryLevel: number, isCharging: boolean): number {
    if (isCharging) return 5000;
    return batteryLevel < 0.2 ? 60000 : batteryLevel < 0.5 ? 30000 : 15000;
  }
}
