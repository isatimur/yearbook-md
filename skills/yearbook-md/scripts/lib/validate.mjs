// Validate a yearbook document. Zero dependencies: this mirrors schema/yearbook-md.schema.json,
// and test/engine.test.mjs keeps the two in step.

import fs from 'node:fs';
import path from 'node:path';
import { THEME_IDS } from '../themes/index.mjs';
import { PAPER_IDS } from './papers.mjs';
import { charCount } from './text.mjs';

export const LIMITS = {
  school: 60, year: 9, motto: 80, name: 40, role: 40, quote: 90, photo: 240, className: 40, teacher: 50,
  eventTitle: 50, date: 30, caption: 160, superTitle: 40, memory: 200, by: 40, prompt: 100,
};
export const COUNTS = { classes: 12, members: 120, staff: 24, events: 24, superlatives: 24, winners: 3, memories: 36, signatures: 6 };
export const REQUIRED = ['school', 'year', 'classes'];
const TOP = ['$schema', 'school', 'year', 'motto', 'theme', 'paper', 'lang', 'staff', 'classes', 'events', 'superlatives', 'memories', 'signatures'];
const LANG = /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;
export const PHOTO_TYPES = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif' };
export const MAX_PHOTO_BYTES = 4 * 1024 * 1024;

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);

/** Check a document. Returns { errors, warnings }. Pass baseDir to check that photo files exist. */
export function validate(doc, { baseDir } = {}) {
  const errors = [];
  const warnings = [];
  if (!isObj(doc)) return { errors: ['the file must hold one JSON object'], warnings };

  const text = (obj, key, where, { max, required = false } = {}) => {
    const v = obj[key];
    if (v === undefined) {
      if (required) errors.push(`${where}"${key}" is required`);
      return;
    }
    if (typeof v !== 'string') return void errors.push(`${where}"${key}" must be text`);
    if (required && v.trim() === '') errors.push(`${where}"${key}" must be non-empty text`);
    if (max && charCount(v) > max) errors.push(`${where}"${key}" has ${charCount(v)} characters; the limit is ${max}`);
  };
  const photo = (obj, where) => {
    text(obj, 'photo', where, { max: LIMITS.photo });
    if (typeof obj.photo !== 'string' || !obj.photo) return;
    const ext = path.extname(obj.photo).toLowerCase();
    if (!PHOTO_TYPES[ext]) return void errors.push(`${where}"photo" must be a png, jpg, webp or gif file`);
    if (baseDir !== undefined) {
      const file = path.resolve(baseDir, obj.photo);
      let stat;
      try { stat = fs.statSync(file); } catch { return void errors.push(`${where}"photo" file not found: ${obj.photo}`); }
      if (!stat.isFile()) errors.push(`${where}"photo" is not a file: ${obj.photo}`);
      else if (stat.size > MAX_PHOTO_BYTES) errors.push(`${where}"photo" is larger than 4 MB: ${obj.photo}`);
    }
  };
  const list = (key, max, each) => {
    const arr = doc[key];
    if (arr === undefined) return;
    if (!Array.isArray(arr)) return void errors.push(`"${key}" must be a list`);
    if (arr.length > max) errors.push(`"${key}" has ${arr.length} entries; the limit is ${max}`);
    arr.forEach((item, i) => {
      const where = `${key}[${i}]: `;
      if (!isObj(item)) return void errors.push(`${where}must be an object`);
      each(item, where);
    });
  };
  const known = (obj, allowed, where) => {
    for (const k of Object.keys(obj)) if (!allowed.includes(k)) errors.push(`${where}unknown field "${k}" (allowed: ${allowed.join(', ')})`);
  };

  known(doc, TOP, '');
  text(doc, 'school', '', { max: LIMITS.school, required: true });
  text(doc, 'year', '', { max: LIMITS.year, required: true });
  text(doc, 'motto', '', { max: LIMITS.motto });
  for (const k of ['$schema', 'theme', 'paper', 'lang']) text(doc, k, '');
  if (typeof doc.theme === 'string' && !THEME_IDS.includes(doc.theme)) errors.push(`"theme" is "${doc.theme}"; use one of: ${THEME_IDS.join(', ')}`);
  if (typeof doc.paper === 'string' && !PAPER_IDS.includes(doc.paper)) errors.push(`"paper" is "${doc.paper}"; use one of: ${PAPER_IDS.join(', ')}`);
  if (typeof doc.lang === 'string' && !LANG.test(doc.lang)) errors.push(`"lang" is "${doc.lang}"; use a language tag such as "en", "pt-BR" or "ar"`);

  if (doc.classes === undefined) errors.push('"classes" is required: add at least one class with members');
  else if (Array.isArray(doc.classes) && doc.classes.length === 0) errors.push('"classes" needs at least one class');

  list('staff', COUNTS.staff, (s, w) => {
    known(s, ['name', 'role', 'quote', 'photo'], w);
    text(s, 'name', w, { max: LIMITS.name, required: true });
    text(s, 'role', w, { max: LIMITS.role });
    text(s, 'quote', w, { max: LIMITS.quote });
    photo(s, w);
  });
  list('classes', COUNTS.classes, (c, w) => {
    known(c, ['name', 'teacher', 'members'], w);
    text(c, 'name', w, { max: LIMITS.className, required: true });
    text(c, 'teacher', w, { max: LIMITS.teacher });
    if (!Array.isArray(c.members) || c.members.length === 0) return void errors.push(`${w}"members" is required: add at least one member`);
    if (c.members.length > COUNTS.members) errors.push(`${w}"members" has ${c.members.length} entries; the limit is ${COUNTS.members}`);
    c.members.forEach((m, j) => {
      const mw = `${w}members[${j}]: `;
      if (!isObj(m)) return void errors.push(`${mw}must be an object`);
      known(m, ['name', 'quote', 'photo'], mw);
      text(m, 'name', mw, { max: LIMITS.name, required: true });
      text(m, 'quote', mw, { max: LIMITS.quote });
      photo(m, mw);
    });
  });
  list('events', COUNTS.events, (e, w) => {
    known(e, ['title', 'date', 'caption', 'photo'], w);
    text(e, 'title', w, { max: LIMITS.eventTitle, required: true });
    text(e, 'date', w, { max: LIMITS.date });
    text(e, 'caption', w, { max: LIMITS.caption });
    photo(e, w);
  });
  list('superlatives', COUNTS.superlatives, (s, w) => {
    known(s, ['title', 'winners'], w);
    text(s, 'title', w, { max: LIMITS.superTitle, required: true });
    if (!Array.isArray(s.winners) || s.winners.length === 0) return void errors.push(`${w}"winners" is required: list one to ${COUNTS.winners} names`);
    if (s.winners.length > COUNTS.winners) errors.push(`${w}"winners" has ${s.winners.length} names; the limit is ${COUNTS.winners}`);
    s.winners.forEach((n, j) => {
      if (typeof n !== 'string' || n.trim() === '') errors.push(`${w}winners[${j}] must be non-empty text`);
      else if (charCount(n) > LIMITS.name) errors.push(`${w}winners[${j}] has ${charCount(n)} characters; the limit is ${LIMITS.name}`);
    });
  });
  list('memories', COUNTS.memories, (m, w) => {
    known(m, ['text', 'by'], w);
    text(m, 'text', w, { max: LIMITS.memory, required: true });
    text(m, 'by', w, { max: LIMITS.by });
  });
  if (doc.signatures !== undefined) {
    const s = doc.signatures;
    if (!isObj(s)) errors.push('"signatures" must be an object such as {"pages": 2}');
    else {
      known(s, ['pages', 'prompt'], 'signatures: ');
      if (!Number.isInteger(s.pages) || s.pages < 0 || s.pages > COUNTS.signatures) errors.push(`signatures: "pages" must be a whole number from 0 to ${COUNTS.signatures}`);
      text(s, 'prompt', 'signatures: ', { max: LIMITS.prompt });
    }
  }

  if (Array.isArray(doc.classes) && !(doc.memories || []).length) {
    warnings.push('no "memories": the quotes page is left out. Ask the user for a few short memories.');
  }
  return { errors, warnings };
}
