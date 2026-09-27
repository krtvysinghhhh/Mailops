export class InvoiceExtractor {
  static extract(text: string): { amount?: string; currency?: string } | null {
    const match = text.match(/(\$\s*\d+(?:\.\d{2})?|€\s*\d+(?:\.\d{2})?|£\s*\d+(?:\.\d{2})?)/);
    return match ? { amount: match[0], currency: match[0][0] } : null;
  }
}
