export class StrictCorsValidator {
  static isAllowedOrigin(origin: string, allowedOrigins: string[]): boolean {
    return allowedOrigins.includes(origin) || allowedOrigins.includes('*');
  }
}
