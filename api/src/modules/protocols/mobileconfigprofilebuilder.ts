export class MobileConfigProfileBuilder {
  static build(domain: string, email: string): string {
    return `<?xml version="1.0" encoding="UTF-8"?><plist version="1.0"><dict><key>PayloadDisplayName</key><string>Mailops (${domain})</string></dict></plist>`;
  }
}
