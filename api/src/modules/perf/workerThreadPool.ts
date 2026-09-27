export class WorkerThreadPool {
  static isWorkerSupported(): boolean { return typeof Worker !== 'undefined'; }
}
