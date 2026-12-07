/**
 * Small interface texts: button labels, form messages, accessibility labels.
 * Content lives in src/content/ui.json, so every site (and language) can change them.
 */
import { z } from 'astro/zod';
import raw from '../content/ui.json';

const text = () => z.string().trim().min(1);

export const uiSchema = z.object({
  accessibility: z.object({
    skipToContent: text(),
    menu: text(),
    mainNav: text(),
    footerNav: text(),
  }),
  forms: z.object({
    optional: text(),
    sending: text(),
    error: text(),
    /** {email} is replaced with the site's contact email. */
    notConnected: text(),
  }),
  games: z.object({
    pick: text(),
    swap: text(),
    picked: text(),
    continue: text(),
    /** {title} */
    added: text(),
    /** {old}, {new} */
    swapped: text(),
    statusReserved: text(),
    statusGiven: text(),
    reservedNote: text(),
    givenNote: text(),
    filterLegend: text(),
    filterAll: text(),
    choosePlaceholder: text(),
    /** {count} */
    countOne: text(),
    /** {count} */
    countMany: text(),
    details: text(),
    close: text(),
    /** {n} */
    photo: text(),
    labelPlatform: text(),
    labelCondition: text(),
    labelGenre: text(),
    labelAge: text(),
    basket: text(),
    basketEmpty: text(),
    /** {title}, {platform} */
    basketFilled: text(),
  }),
});

export type Ui = z.infer<typeof uiSchema>;

export const ui: Ui = uiSchema.parse(raw);

/** Texts that client-side scripts need. Embedded once per page as JSON. */
export const clientUi = { forms: ui.forms, games: ui.games };
export type ClientUi = typeof clientUi;
