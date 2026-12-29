export class HighContrastTheme {
  static isEnabled(): boolean {
    return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-contrast: more)').matches;
  }
}
