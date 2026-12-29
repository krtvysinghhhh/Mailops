export class DaneSmtpValidator {
  static isTlsaValid(usage: number, selector: number, mType: number): boolean {
    return [0, 1, 2, 3].includes(usage) && [0, 1].includes(selector) && [0, 1, 2].includes(mType);
  }
}
