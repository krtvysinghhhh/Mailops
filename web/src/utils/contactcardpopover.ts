export class ContactCardPopover {
  static computePosition(rect: DOMRect): { top: number; left: number } {
    return { top: rect.bottom + 8, left: Math.max(16, rect.left) };
  }
}
