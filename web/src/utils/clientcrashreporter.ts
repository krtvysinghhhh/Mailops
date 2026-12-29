export class ClientCrashReporter {
  static logError(err: Error): void {
    console.error('[Mailops Client Error]', err.name, err.message);
  }
}
