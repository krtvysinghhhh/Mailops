export class DmarcStrictEvaluator {
  static checkAlignment(headerDomain: string, authDomain: string, isStrict = false): boolean {
    const h = headerDomain.toLowerCase();
    const a = authDomain.toLowerCase();
    if (isStrict) return h === a;
    return h === a || h.endsWith('.' + a) || a.endsWith('.' + h);
  }
}
