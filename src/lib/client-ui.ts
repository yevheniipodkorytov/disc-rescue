/** Browser-side access to the interface texts embedded by BaseLayout (keeps zod out of the JS bundle). */
import type { ClientUi } from './ui';

export function readClientUi(): ClientUi {
  const el = document.getElementById('ui-texts');
  return JSON.parse(el?.textContent ?? '{}') as ClientUi;
}

export { fill } from './schema-fill';
