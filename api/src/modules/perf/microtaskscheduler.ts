export class MicrotaskScheduler {
  static async yieldToMain(): Promise<void> { return new Promise(resolve => setTimeout(resolve, 0)); }
}
