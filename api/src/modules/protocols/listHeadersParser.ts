export class ListHeadersParser {
  static parse(headers: Record<string, string>): { help?: string; subscribe?: string; unsubscribe?: string } {
    return { help: headers['list-help'], subscribe: headers['list-subscribe'], unsubscribe: headers['list-unsubscribe'] };
  }
}
