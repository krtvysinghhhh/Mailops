export class FlightReservationExtractor {
  static extract(text: string): { pnr?: string; flightNumber?: string } | null {
    const pnrMatch = text.match(/\b([A-Z0-9]{6})\b/);
    return pnrMatch ? { pnr: pnrMatch[0] } : null;
  }
}
