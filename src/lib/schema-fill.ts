/** Fill "{name}" placeholders: fill('Hi {name}', { name: 'Ann' }) -> "Hi Ann". */
export const fill = (template: string, vars: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => vars[key] ?? match);
