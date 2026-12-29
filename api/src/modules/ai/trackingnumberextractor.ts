export class TrackingNumberExtractor {
  static extract(text: string): { carrier: string; trackingNumber: string } | null {
    const match = text.match(/\b(1Z[0-9A-Z]{16}|[0-9]{12,22})\b/);
    return match ? { carrier: match[0].startsWith('1Z') ? 'UPS' : 'Standard Carrier', trackingNumber: match[0] } : null;
  }
}
