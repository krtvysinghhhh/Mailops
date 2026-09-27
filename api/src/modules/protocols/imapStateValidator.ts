export type ImapState = 'NOT_AUTHENTICATED' | 'AUTHENTICATED' | 'SELECTED' | 'LOGOUT';
export class ImapStateValidator {
  static canExecute(state: ImapState, cmd: string): boolean {
    const upper = cmd.toUpperCase();
    if (state === 'NOT_AUTHENTICATED') return ['LOGIN', 'AUTHENTICATE', 'STARTTLS', 'CAPABILITY', 'NOOP', 'LOGOUT'].includes(upper);
    if (state === 'AUTHENTICATED') return ['SELECT', 'EXAMINE', 'CREATE', 'DELETE', 'RENAME', 'LIST', 'STATUS', 'LOGOUT'].includes(upper);
    if (state === 'SELECTED') return true;
    return false;
  }
}
