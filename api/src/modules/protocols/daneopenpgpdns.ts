export class DaneOpenPgpDns {
  static async computeDnsName(localPart: string, domain: string): Promise<string> {
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(localPart.toLowerCase()));
    const hex = Array.from(new Uint8Array(hash)).slice(0, 28).map(b => b.toString(16).padStart(2, '0')).join('');
    return `${hex}._openpgpkey.${domain}`;
  }
}
