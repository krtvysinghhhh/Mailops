export class JmapMailSubmission {
  static validateSubmission(identityId: string, emailId: string): boolean {
    return !!identityId && !!emailId;
  }
}
