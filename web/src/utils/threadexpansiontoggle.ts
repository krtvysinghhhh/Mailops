export class ThreadExpansionToggle {
  static toggleAll(currentMap: Record<string, boolean>, expand: boolean): Record<string, boolean> {
    const next: Record<string, boolean> = {};
    for (const k of Object.keys(currentMap)) next[k] = expand;
    return next;
  }
}
