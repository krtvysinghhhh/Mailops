export interface ActionItem { task: string; assignee?: string; due?: string; }
export class ActionItemMatrix {
  static create(task: string, assignee?: string): ActionItem { return { task, assignee }; }
}
