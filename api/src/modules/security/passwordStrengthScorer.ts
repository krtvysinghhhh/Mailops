export class PasswordStrengthScorer {
  static score(pass: string): number {
    let s = 0;
    if (pass.length >= 8) s += 25;
    if (pass.length >= 12) s += 25;
    if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) s += 25;
    if (/[0-9]/.test(pass) && /[^A-Za-z0-9]/.test(pass)) s += 25;
    return s;
  }
}
