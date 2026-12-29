export interface VTodoItem { uid: string; summary: string; due?: string; completed?: boolean; }
export class VtodoSerializer {
  static serialize(task: VTodoItem): string {
    return [`BEGIN:VTODO`, `UID:${task.uid}`, `SUMMARY:${task.summary}`, `STATUS:${task.completed ? 'COMPLETED' : 'NEEDS-ACTION'}`, `END:VTODO`].join('\r\n');
  }
}
