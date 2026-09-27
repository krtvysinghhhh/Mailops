export class HotelReservationExtractor {
  static extract(text: string): { checkIn?: string; hotelName?: string } | null {
    const match = text.match(/Check-in:\s*([A-Za-z0-9, ]+)/i);
    return match ? { checkIn: match[1] } : null;
  }
}
