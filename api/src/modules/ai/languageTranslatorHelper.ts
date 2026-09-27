export class LanguageTranslatorHelper {
  static buildTranslationPrompt(text: string, targetLang: string): string {
    return `Translate the following email into ${targetLang}, maintaining professional business context:\n\n${text}`;
  }
}
