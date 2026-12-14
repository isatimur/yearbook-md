// What `npm run print-check` prints. The kit (skill-kit) does the rest:
// it opens each case in Chromium, prints it to PDF, and checks the page count and the text scale.
// Every example x theme x paper must print exactly the pages the layout planner promises.
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderYearbook, plan } from '../skills/yearbook-md/scripts/lib/render.mjs';
import { validate } from '../skills/yearbook-md/scripts/lib/validate.mjs';
import { PAPER_IDS } from '../skills/yearbook-md/scripts/lib/papers.mjs';
import { THEME_IDS } from '../skills/yearbook-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function* cases() {
  const examples = readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json')).sort();
  for (const file of examples) {
    const doc = JSON.parse(readFileSync(path.join(root, 'examples', file), 'utf8'));
    const { errors } = validate(doc, { baseDir: path.join(root, 'examples') });
    if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
    for (const theme of THEME_IDS) {
      for (const paper of PAPER_IDS) {
        yield {
          name: `${path.basename(file, '.json')}-${theme}-${paper}`,
          html: renderYearbook(doc, { theme, paper, baseDir: path.join(root, 'examples') }),
          pages: plan(doc, paper).length,
        };
      }
    }
  }
}

// Below this the fit script has shrunk a name, quote or caption too far to read.
export const minScale = 0.7;

// Every page must be a sheet of exactly the paper size, with nothing cut off or spilling over.
export async function measure(page) {
  const bad = await page.evaluate(() => {
    const out = [];
    for (const p of document.querySelectorAll('.page')) {
      if (p.scrollHeight > p.clientHeight + 1 || p.scrollWidth > p.clientWidth + 1) out.push(`page ${p.dataset.page} overflows`);
      const box = p.getBoundingClientRect();
      for (const c of p.querySelectorAll('.tile,.ev,.sup,.mem,.toc li')) {
        const r = c.getBoundingClientRect();
        if (r.right > box.right + 1 || r.bottom > box.bottom + 1 || r.left < box.left - 1) out.push(`page ${p.dataset.page}: a cell leaves the sheet`);
      }
    }
    return out;
  });
  return { ok: bad.length === 0, note: bad.slice(0, 3).join('; ') || 'every page inside its sheet' };
}
