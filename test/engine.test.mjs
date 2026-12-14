// Engine tests: validation, pagination, rendering, photos, direction, schema agreement.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate, LIMITS, COUNTS, REQUIRED } from '../skills/yearbook-md/scripts/lib/validate.mjs';
import { renderYearbook, renderPreview, plan } from '../skills/yearbook-md/scripts/lib/render.mjs';
import { paginate } from '../skills/yearbook-md/scripts/lib/layout.mjs';
import { textDir, langDir, esc, initials } from '../skills/yearbook-md/scripts/lib/text.mjs';
import { PAPERS, PAPER_IDS } from '../skills/yearbook-md/scripts/lib/papers.mjs';
import { THEMES, THEME_IDS } from '../skills/yearbook-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const exDir = path.join(root, 'examples');
const examples = fs.readdirSync(exDir).filter((f) => f.endsWith('.json'));
const load = (f) => JSON.parse(fs.readFileSync(path.join(exDir, f), 'utf8'));
const members = (n) => Array.from({ length: n }, (_, i) => ({ name: `Person ${i + 1}` }));
const base = { school: 'Test School', year: '2026', classes: [{ name: 'Class A', members: members(3) }] };

test('there are at least five examples, and every example is valid', () => {
  assert.ok(examples.length >= 5);
  for (const f of examples) assert.deepEqual(validate(load(f), { baseDir: exDir }).errors, [], f);
});

test('there are five themes', () => assert.equal(THEME_IDS.length, 5));

test('validate: required fields, unknown fields, limits, enums', () => {
  assert.deepEqual(validate(base).errors, []);
  assert.match(validate({ year: '1', classes: base.classes }).errors.join(), /"school" is required/);
  assert.match(validate({ school: 'S', year: '1' }).errors.join(), /"classes" is required/);
  assert.match(validate({ ...base, classes: [] }).errors.join(), /at least one class/);
  assert.match(validate({ ...base, colour: 'red' }).errors.join(), /unknown field "colour"/);
  assert.match(validate({ ...base, school: 'x'.repeat(61) }).errors.join(), /61 characters; the limit is 60/);
  assert.match(validate({ ...base, theme: 'neon' }).errors.join(), /"theme" is "neon"/);
  assert.match(validate({ ...base, paper: 'a3' }).errors.join(), /"paper" is "a3"/);
  assert.match(validate({ ...base, lang: 'english!' }).errors.join(), /"lang"/);
  assert.match(validate({ ...base, classes: [{ name: 'A', members: [{ name: '' }] }] }).errors.join(), /members\[0\]: "name" must be non-empty/);
  assert.match(validate({ ...base, classes: [{ name: 'A', members: [{ name: 'N', quote: 'q'.repeat(91) }] }] }).errors.join(), /"quote" has 91/);
  assert.match(validate({ ...base, classes: [{ name: 'A', members: [] }] }).errors.join(), /"members" is required/);
  assert.match(validate({ ...base, superlatives: [{ title: 'T', winners: ['a', 'b', 'c', 'd'] }] }).errors.join(), /limit is 3/);
  assert.match(validate({ ...base, signatures: { pages: 9 } }).errors.join(), /0 to 6/);
  assert.match(validate([]).errors.join(), /one JSON object/);
  assert.equal(validate(base).warnings.length, 1, 'warns when memories are missing');
});

test('validate: photo files must exist, be images and stay small', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'yearbook-md-photo-'));
  const doc = (photo) => ({ ...base, classes: [{ name: 'A', members: [{ name: 'N', photo }] }] });
  assert.match(validate(doc('nope.png'), { baseDir: tmp }).errors.join(), /file not found/);
  assert.match(validate(doc('x.svg'), { baseDir: tmp }).errors.join(), /png, jpg, webp or gif/);
  fs.writeFileSync(path.join(tmp, 'ok.png'), Buffer.from('89504e470d0a1a0a', 'hex'));
  assert.deepEqual(validate(doc('ok.png'), { baseDir: tmp }).errors, []);
  const html = renderYearbook(doc('ok.png'), { baseDir: tmp, webfonts: false });
  assert.match(html, /<img src="data:image\/png;base64,iVBORw0KGgo=" alt="N">/);
  assert.throws(() => renderYearbook(doc('nope.png'), { baseDir: tmp }), /cannot read photo/);
});

test('limits count characters, not UTF-16 units', () => {
  const m = (name) => ({ ...base, classes: [{ name: 'A', members: [{ name }] }] });
  assert.deepEqual(validate(m('🌱'.repeat(40))).errors, []);
  assert.equal(validate(m('🌱'.repeat(41))).errors.length, 1);
});

test('the skill copy of the schema matches schema/, and both match the engine', () => {
  const a = fs.readFileSync(path.join(root, 'schema/yearbook-md.schema.json'), 'utf8');
  const b = fs.readFileSync(path.join(root, 'skills/yearbook-md/schema.json'), 'utf8');
  assert.equal(b, a, 'copy schema/yearbook-md.schema.json to skills/yearbook-md/schema.json');
  const s = JSON.parse(a);
  assert.deepEqual(s.properties.theme.enum, THEME_IDS);
  assert.deepEqual(s.properties.paper.enum, PAPER_IDS);
  assert.deepEqual(s.required, REQUIRED);
  const P = s.properties;
  assert.equal(P.school.maxLength, LIMITS.school);
  assert.equal(P.year.maxLength, LIMITS.year);
  assert.equal(P.motto.maxLength, LIMITS.motto);
  assert.equal(s.$defs.person.properties.name.maxLength, LIMITS.name);
  assert.equal(s.$defs.person.properties.quote.maxLength, LIMITS.quote);
  assert.equal(P.classes.maxItems, COUNTS.classes);
  assert.equal(P.classes.items.properties.members.maxItems, COUNTS.members);
  assert.equal(P.classes.items.properties.teacher.maxLength, LIMITS.teacher);
  assert.equal(P.staff.maxItems, COUNTS.staff);
  assert.equal(P.events.maxItems, COUNTS.events);
  assert.equal(P.events.items.properties.caption.maxLength, LIMITS.caption);
  assert.equal(P.superlatives.items.properties.winners.maxItems, COUNTS.winners);
  assert.equal(P.memories.items.properties.text.maxLength, LIMITS.memory);
  assert.equal(P.signatures.properties.pages.maximum, COUNTS.signatures);
});

test('paginate: portrait grids split cleanly and the contents match the pages', () => {
  const doc = { ...base, classes: [{ name: 'A', members: members(10) }, { name: 'B', members: members(9) }], signatures: { pages: 2 } };
  const p = paginate(doc, 'a4'); // 9 per page
  assert.deepEqual(p.map((x) => x.type), ['cover', 'contents', 'class', 'class', 'class', 'signatures', 'signatures', 'back']);
  assert.deepEqual(p.filter((x) => x.type === 'class').map((x) => x.items.length), [9, 1, 9]);
  const toc = Object.fromEntries(p[1].entries.map((e) => [e.title, e.page]));
  assert.equal(toc.A, 3);
  assert.equal(toc.B, 5);
  assert.equal(toc.Signatures, 6);
  assert.equal(paginate({ ...base, classes: [{ name: 'A', members: members(8) }], signatures: { pages: 0 } }, 'square').length, 4);
  assert.equal(plan(base).length, 6, 'cover, contents, one class page, two signature pages, back');
});

test('render: one sheet per page, the right page size, theme CSS, fit script', () => {
  for (const theme of THEME_IDS) {
    for (const paper of PAPER_IDS) {
      const html = renderYearbook(base, { theme, paper });
      const p = PAPERS[paper];
      assert.match(html, new RegExp(`@page\\{size:${p.w}mm ${p.h}mm;margin:0\\}`));
      assert.equal((html.match(/<section class="page /g) || []).length, plan(base, paper).length);
      assert.match(html, new RegExp(`theme-${theme}`));
      assert.match(html, /data-fit="pending"/);
      assert.match(html, /<title>Test School 2026: Yearbook<\/title>/);
    }
  }
});

test('render: options override the document; unknown theme throws; missing photos become monograms', () => {
  assert.match(renderYearbook({ ...base, theme: 'varsity' }), /page theme-varsity/);
  assert.match(renderYearbook({ ...base, theme: 'varsity' }, { theme: 'gazette' }), /page theme-gazette/);
  assert.throws(() => renderYearbook(base, { theme: 'neon' }), /unknown theme/);
  assert.throws(() => renderYearbook(base, { paper: 'a3' }), /unknown paper/);
  assert.doesNotMatch(renderYearbook(base, { webfonts: false }), /fonts\.googleapis/);
  assert.match(renderYearbook(base), /fonts\.googleapis/);
  const html = renderYearbook(base);
  assert.match(html, /<span class="mono" aria-hidden="true">P<\/span>/);
  assert.doesNotMatch(html, /<img /);
});

test('monograms: first and last initial, any script', () => {
  assert.equal(initials('Amara Okafor'), 'AO');
  assert.equal(initials('Mary Jane van der Berg'), 'MB');
  assert.equal(initials('Madonna'), 'M');
  assert.equal(initials('田中 さくら'), '田さ');
  assert.equal(initials('Zoë Åkesson'), 'ZÅ');
  assert.equal(initials('---'), '?');
});

test('preview: one cover and one portrait page per theme, with labels', () => {
  const html = renderPreview(base);
  assert.equal((html.match(/<figure class="preview">/g) || []).length, THEME_IDS.length);
  assert.equal((html.match(/<section class="page /g) || []).length, THEME_IDS.length * 2);
  for (const id of THEME_IDS) assert.match(html, new RegExp(`${id} <span>· ${esc(THEMES[id].label)}`));
});

test('right-to-left and non-Latin text', () => {
  assert.equal(textDir('مرحبا'), 'rtl');
  assert.equal(langDir('ar'), 'rtl');
  assert.equal(langDir('pt-BR'), 'ltr');
  const doc = load('al-noor-school.json');
  const html = renderYearbook(doc);
  assert.match(html, /<html lang="ar" dir="rtl"/);
  assert.match(html, /<h1 class="school" dir="auto">مدرسة النور<\/h1>/);
  assert.match(html, /田中 さくら/);
  assert.match(html, /Александр Петров/);
});

test('every theme has an id, label, mood, fonts and scoped CSS', () => {
  for (const [id, t] of Object.entries(THEMES)) {
    assert.equal(t.id, id);
    for (const k of ['label', 'mood', 'css']) assert.equal(typeof t[k], 'string', `${id}.${k}`);
    assert.ok(Array.isArray(t.fonts) && t.fonts.length);
    for (const rule of t.css.split('}').map((r) => r.trim()).filter(Boolean)) {
      assert.match(rule, new RegExp(`^\\.theme-${id}`), `${id}: scope every rule to .theme-${id}: ${rule.slice(0, 60)}`);
    }
  }
});
