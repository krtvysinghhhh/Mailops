export class SecureCookieFlags {
  static format(name: string, value: string, maxAgeSec = 86400): string {
    return `${name}=${value}; Path=/; Max-Age=${maxAgeSec}; HttpOnly; Secure; SameSite=Strict`;
  }
}
