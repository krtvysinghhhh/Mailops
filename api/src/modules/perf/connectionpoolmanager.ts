export class ConnectionPoolManager {
  private activeSockets = new Map<string, { socketId: string; lastUsed: number }>();
  register(host: string, port: number, socketId: string): void {
    this.activeSockets.set(`${host}:${port}`, { socketId, lastUsed: Date.now() });
  }
}
