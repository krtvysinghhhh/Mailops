export class ActionHistoryUndoStack<T> {
  private undoStack: T[] = [];
  private redoStack: T[] = [];
  push(action: T): void { this.undoStack.push(action); this.redoStack = []; }
  undo(): T | undefined {
    const act = this.undoStack.pop();
    if (act) this.redoStack.push(act);
    return act;
  }
  redo(): T | undefined {
    const act = this.redoStack.pop();
    if (act) this.undoStack.push(act);
    return act;
  }
}
