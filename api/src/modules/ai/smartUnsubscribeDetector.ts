export class SmartUnsubscribeDetector {
  static extractLink(html: string): string | null {
    const match = html.match(/href="([^"]*(?:unsubscribe|optout)[^"]*)"/i);
    return match ? match[1] : null;
  }
}
