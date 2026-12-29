export interface ThreadNode { id: string; subject: string; children: ThreadNode[]; }
export class ThreadFlattener {
  static flatten(root: ThreadNode): ThreadNode[] {
    const result: ThreadNode[] = [];
    const stack: ThreadNode[] = [root];
    while (stack.length > 0) {
      const node = stack.pop()!;
      result.push(node);
      for (let i = node.children.length - 1; i >= 0; i--) stack.push(node.children[i]);
    }
    return result;
  }
}
