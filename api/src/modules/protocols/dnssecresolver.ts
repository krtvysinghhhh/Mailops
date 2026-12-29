export class DnssecResolver {
  static isAdVerified(dnsHeaderFlags: number): boolean { return (dnsHeaderFlags & 0x0020) !== 0; }
}
