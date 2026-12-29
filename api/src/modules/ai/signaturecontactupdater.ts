export class SignatureContactUpdater {
  static extractPhone(text: string): string | null {
    const match = text.match(/(\+?\d{1,3}[-.\s]?\(?\d{1,4}\)?[-.\s]?\d{1,4}[-.\s]?\d{1,9})/);
    return match ? match[0] : null;
  }
}
