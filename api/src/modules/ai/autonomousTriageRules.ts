export class AutonomousTriageRules {
  static shouldAutoArchive(sender: string, readWithoutReplyCount: number): boolean {
    return readWithoutReplyCount >= 10;
  }
}
