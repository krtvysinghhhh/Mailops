export class DragDropZoneHelper {
  static isValidDrop(dataTransfer: DataTransfer): boolean {
    return dataTransfer && dataTransfer.types && dataTransfer.types.includes('Files');
  }
}
