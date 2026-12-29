export class CssSelectorSanitizer {
  static sanitize(css: string): string {
    return css.replace(/@import[^;]*;/gi, '').replace(/url\([^)]*\)/gi, 'none');
  }
}
