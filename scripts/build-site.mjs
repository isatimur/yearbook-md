// Build the website assets from the real engine. Never hand-draw a sample.
//   site/examples/<example>-<theme>.html  every example in its own theme, the first example in every theme
//   site/shots/<theme>-cover.jpg, <theme>-class.jpg   real pages, one cover and one portrait page per theme
//   site/shots/collegiate-{events,signatures,memories}.jpg   extra pages for the hero and the gallery
//   site/sitemap.xml                       the home page plus every example page
// Run: npm run site            (shots need Playwright and skill-kit; skip them with --no-shots)
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderYearbook, plan } from '../skills/yearbook-md/scripts/lib/render.mjs';
import { validate } from '../skills/yearbook-md/scripts/lib/validate.mjs';
import { THEME_IDS } from '../skills/yearbook-md/scripts/themes/index.mjs';

const SITE_URL = 'https://isatimur.github.io/yearbook-md/';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'site');
const exDir = path.join(site, 'examples');
const shotDir = path.join(site, 'shots');
rmSync(exDir, { recursive: true, force: true });
rmSync(shotDir, { recursive: true, force: true });
for (const d of [exDir, shotDir]) mkdirSync(d, { recursive: true });

const examples = readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json')).sort();
const hero = 'fernhill-academy';
const pages = [];
for (const file of examples) {
  const name = path.basename(file, '.json');
  const doc = JSON.parse(readFileSync(path.join(root, 'examples', file), 'utf8'));
  const { errors } = validate(doc, { baseDir: path.join(root, 'examples') });
  if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
  const themes = name === hero ? THEME_IDS : [doc.theme];
  for (const theme of themes) {
    const out = path.join(exDir, `${name}-${theme}.html`);
    writeFileSync(out, renderYearbook(doc, { theme, baseDir: path.join(root, 'examples') }));
    pages.push({ out, name, theme, doc });
  }
}
console.log(`rendered ${pages.length} pages into site/examples/`);

const today = new Date().toISOString().slice(0, 10);
const urls = [`  <url><loc>${SITE_URL}</loc><lastmod>${today}</lastmod></url>`]
  .concat(pages.map((p) => `  <url><loc>${SITE_URL}examples/${path.basename(p.out)}</loc></url>`));
writeFileSync(
  path.join(site, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);
console.log(`wrote site/sitemap.xml: ${urls.length} URLs`);

if (!process.argv.includes('--no-shots')) {
  const { withBrowser } = await import('skill-kit');
  await withBrowser(async ({ page, open }) => {
    for (const p of pages.filter((x) => x.name === hero)) {
      const pl = plan(p.doc, 'a4');
      const at = (type) => pl.findIndex((x) => x.type === type) + 1;
      const wanted = { cover: at('cover'), class: at('class') };
      if (p.theme === 'collegiate') Object.assign(wanted, { events: at('events'), signatures: at('signatures'), memories: at('memories'), staff: at('staff') });
      await open(p.out);
      const fit = await page.evaluate(() => document.documentElement.dataset.fit);
      if (fit !== 'ok') throw new Error(`${p.out}: some text does not fit its box`);
      for (const [label, n] of Object.entries(wanted)) {
        const target = path.join(shotDir, `${p.theme}-${label}.jpg`);
        await (await page.$(`.page[data-page="${n}"]`)).screenshot({ path: target, type: 'jpeg', quality: 86 });
        console.log(`shot site/shots/${p.theme}-${label}.jpg`);
      }
    }
  }, { viewport: { width: 900, height: 1200 }, deviceScaleFactor: 1.6 });
}
