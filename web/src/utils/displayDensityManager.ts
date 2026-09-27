export type DisplayDensity = 'compact' | 'normal' | 'relaxed';
export class DisplayDensityManager {
  static getRowHeight(density: DisplayDensity): number {
    if (density === 'compact') return 48;
    if (density === 'relaxed') return 84;
    return 64;
  }
}
