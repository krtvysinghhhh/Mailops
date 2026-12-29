export class ToneSwitcher {
  static getToneInstruction(tone: 'formal' | 'casual' | 'direct' | 'empathetic'): string {
    if (tone === 'formal') return 'Use professional, courteous, and polite business language.';
    if (tone === 'direct') return 'Be concise, clear, and get straight to the point in 2 sentences.';
    if (tone === 'empathetic') return 'Show deep understanding, warmth, and supportive sentiment.';
    return 'Use a friendly, conversational tone.';
  }
}
