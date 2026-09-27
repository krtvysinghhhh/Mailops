export class SieveExtPrograms {
  static isAllowedProgram(name: string): boolean { return ['spamc', 'clamav'].includes(name); }
}
