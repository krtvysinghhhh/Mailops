export class CarddavInjectionShield {
  static sanitizeProperty(name: string): string {
    return name.replace(/[^A-Za-z0-9_-]/g, '').toUpperCase();
  }
}
