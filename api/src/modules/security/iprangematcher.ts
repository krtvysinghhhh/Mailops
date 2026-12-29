export class IpRangeMatcher {
  static matchIp(ip: string, allowedIp: string): boolean {
    return ip === allowedIp || allowedIp === '0.0.0.0/0';
  }
}
