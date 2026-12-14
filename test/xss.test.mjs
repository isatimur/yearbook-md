// Every piece of user text must reach the page escaped. Two layers:
//   1. known attack strings in every field, theme and paper;
//   2. a seeded property test with random hostile text (replay with the seed).
// A page is safe when its tags are exactly the tags a clean document gives: the same elements, no extra ones.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderYearbook, renderPreview } from '../skills/yearbook-md/scripts/lib/render.mjs';
import { THEME_IDS } from '../skills/yearbook-md/scripts/themes/index.mjs';
import { PAPER_IDS } from '../skills/yearbook-md/scripts/lib/papers.mjs';

const ATTACKS = [
  '<script>alert(1)</script>',
  '<img src=x onerror=alert(1)>',
  '"><svg onload=alert(1)>',
  "'><iframe src=javascript:alert(1)>",
  '</title><script>alert(1)</script>',
  '</style><script>alert(1)</script>',
  '- <b onmouseover=alert(1)>list item</b>',
  '&lt;script&gt; already escaped &amp; stays text',
];

/** A document that fills every text field with the given text. */
function docWith(t) {
  return {
    school: t(), year: t(), motto: t(),
    staff: [{ name: t(), role: t(), quote: t() }],
    classes: [{ name: t(), teacher: t(), members: [{ name: t(), quote: t() }, { name: t() }] }],
    events: [{ title: t(), date: t(), caption: t() }],
    superlatives: [{ title: t(), winners: [t(), t()] }],
    memories: [{ text: t(), by: t() }],
    signatures: { pages: 1, prompt: t() },
  };
}

const tagCounts = (html) => {
  const counts = {};
  for (const [, name] of html.matchAll(/<([a-z][a-z0-9]*)\b/gi)) counts[name.toLowerCase()] = (counts[name.toLowerCase()] || 0) + 1;
  return counts;
};
const CLEAN = (opts) => tagCounts(renderYearbook(docWith(() => 'x'), opts));

function assertSafe(html, expected, label) {
  assert.deepEqual(tagCounts(html), expected, `${label}: the tags changed, so text became markup`);
  assert.equal((html.match(/<script\b/gi) || []).length, 1, `${label}: one script only`);
  for (const [tag] of html.matchAll(/<[a-z][^>]*>/gi)) {
    assert.doesNotMatch(tag.replace(/"[^"]*"/g, '""'), /\son[a-z]+\s*=/i, `${label}: event handler attribute in ${tag.slice(0, 80)}`);
  }
}

test('attack strings in every field, theme and paper are escaped', () => {
  for (const attack of ATTACKS) {
    for (const theme of THEME_IDS) {
      for (const paper of PAPER_IDS) {
        const opts = { theme, paper };
        assertSafe(renderYearbook(docWith(() => attack), opts), CLEAN(opts), `${theme}/${paper}: ${attack}`);
      }
    }
  }
});

test('one hostile field at a time', () => {
  const clean = CLEAN({});
  const keys = ['school', 'year', 'motto'];
  for (const key of keys) {
    const doc = docWith(() => 'x');
    doc[key] = ATTACKS[1];
    assertSafe(renderYearbook(doc), clean, key);
  }
});

test('the lang attribute cannot break out of its quotes', () => {
  const html = renderYearbook({ ...docWith(() => 'x'), lang: 'en" onload="alert(1)' });
  assert.match(html, /lang="en&quot; onload=&quot;alert\(1\)"/);
  assertSafe(html, CLEAN({}), 'lang');
});

test('preview escapes too', () => {
  const html = renderPreview(docWith(() => ATTACKS[0]));
  assert.equal((html.match(/<script\b/gi) || []).length, 1);
  assert.doesNotMatch(html, /<script>alert/);
});

// mulberry32: small, fast, deterministic.
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PIECES = ['<', '>', '"', "'", '&', '/', '=', 'script', 'onerror', ' ', '\n', '\n\n', '- ', 'مرحبا', 'שלום', '種', '🌱', 'é', 'x', String.fromCharCode(0x202e), String.fromCharCode(0)];

test('property: random hostile text never injects markup', () => {
  const SEED = 20261214;
  const CASES = 200;
  const r = rng(SEED);
  const text = () => 'x' + Array.from({ length: 1 + Math.floor(r() * 12) }, () => PIECES[Math.floor(r() * PIECES.length)]).join('');
  const clean = Object.fromEntries(THEME_IDS.map((t) => [t, CLEAN({ theme: t })]));
  for (let i = 0; i < CASES; i++) {
    const doc = docWith(text);
    const theme = THEME_IDS[i % THEME_IDS.length];
    try {
      assertSafe(renderYearbook(doc, { theme }), clean[theme], `case ${i}`);
    } catch (e) {
      e.message += `\n(seed ${SEED}, case ${i}, doc ${JSON.stringify(doc)})`;
      throw e;
    }
  }
});
