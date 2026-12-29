export class SmtpUtf8Validator {
  static isValid(email: string): boolean { return email.includes('@') && email.length > 3; }
}
