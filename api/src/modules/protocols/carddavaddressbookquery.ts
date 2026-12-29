export class CarddavAddressbookQuery {
  static extractTextMatch(xml: string): string | null {
    const match = xml.match(/<C:text-match[^>]*>([^<]+)<\/C:text-match>/);
    return match ? match[1] : null;
  }
}
