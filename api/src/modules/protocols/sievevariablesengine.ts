export class SieveVariablesEngine {
  static evaluate(template: string, vars: Record<string, string>): string {
    return template.replace(/\$\{([^}]+)\}/g, (_, k) => vars[k] || '');
  }
}
