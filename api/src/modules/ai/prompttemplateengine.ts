export class PromptTemplateEngine {
  static render(template: string, context: Record<string, string>): string {
    return template.replace(/{{\s*(\w+)\s*}}/g, (_, k) => context[k] || '');
  }
}
