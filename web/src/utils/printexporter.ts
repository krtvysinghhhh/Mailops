export class PrintExporter {
  static triggerPrint(): void {
    if (typeof window !== 'undefined') window.print();
  }
}
