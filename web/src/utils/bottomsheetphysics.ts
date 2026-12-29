export class BottomSheetPhysics {
  static calculateOffset(deltaY: number): number {
    return deltaY < 0 ? deltaY * 0.3 : deltaY;
  }
}
