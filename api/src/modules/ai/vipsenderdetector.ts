export class VipSenderDetector {
  static isVip(receivedCount: number, replyRate: number): boolean {
    return receivedCount >= 5 && replyRate >= 0.8;
  }
}
