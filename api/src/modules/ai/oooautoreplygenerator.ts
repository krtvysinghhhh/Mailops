export class OooAutoreplyGenerator {
  static generate(returnDate: string, delegateEmail?: string): string {
    let msg = `Thank you for reaching out. I am currently out of the office returning on ${returnDate}.`;
    if (delegateEmail) msg += ` For urgent inquiries, please contact ${delegateEmail}.`;
    return msg;
  }
}
