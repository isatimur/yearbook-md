// Theme registry. To add a theme: copy a theme file, give it a new id,
// import it here, and add the id to the "theme" enum in both schema files.

import collegiate from './collegiate.mjs';
import varsity from './varsity.mjs';
import scrapbook from './scrapbook.mjs';
import gazette from './gazette.mjs';
import midnight from './midnight.mjs';

export const THEMES = Object.fromEntries([collegiate, varsity, scrapbook, gazette, midnight].map((t) => [t.id, t]));
export const THEME_IDS = Object.keys(THEMES);
export const DEFAULT_THEME = 'collegiate';
