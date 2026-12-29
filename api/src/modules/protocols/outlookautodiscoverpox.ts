export class OutlookAutodiscoverPox {
  static format(email: string, domain: string): string {
    return `<Autodiscover xmlns="http://schemas.microsoft.com/exchange/autodiscover/responseschema/2006"><Response><User><EMailAddress>${email}</EMailAddress></User></Response></Autodiscover>`;
  }
}
