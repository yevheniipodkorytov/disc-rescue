/**
 * The basket holds ONE game (one disc per person at a time).
 * Stored in localStorage on the visitor's device only. Nothing is sent anywhere.
 */
export interface Picked {
  id: string;
  title: string;
  platform: string;
}

const KEY = 'disc-rescue:pick';
export const BASKET_EVENT = 'basket:change';

export function getPicked(): Picked | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Picked) : null;
  } catch {
    return null;
  }
}

export function setPicked(pick: Picked | null): void {
  try {
    if (pick) localStorage.setItem(KEY, JSON.stringify(pick));
    else localStorage.removeItem(KEY);
  } catch {
    // Storage blocked (private mode etc.): basket just won't persist across pages.
  }
  window.dispatchEvent(new CustomEvent<Picked | null>(BASKET_EVENT, { detail: pick }));
}
