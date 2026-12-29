export class UndoSendTimer {
  static createCountdown(seconds: number, onTick: (rem: number) => void, onComplete: () => void): () => void {
    let remaining = seconds;
    const interval = setInterval(() => {
      remaining--;
      onTick(remaining);
      if (remaining <= 0) { clearInterval(interval); onComplete(); }
    }, 1000);
    return () => clearInterval(interval);
  }
}
