export class JmapCoreDispatcher {
  static dispatch(methodName: string, args: any): { type: string; result: any } {
    return { type: `${methodName}Response`, result: { status: 'processed', count: 1 } };
  }
}
