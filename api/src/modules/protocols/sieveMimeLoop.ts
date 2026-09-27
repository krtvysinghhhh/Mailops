export class SieveMimeLoop {
  static filterParts(parts: { contentType: string }[], allowedTypes: string[]): { contentType: string }[] {
    return parts.filter(p => allowedTypes.includes(p.contentType));
  }
}
