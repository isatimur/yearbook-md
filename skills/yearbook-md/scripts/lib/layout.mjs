// Plan the pages of a yearbook. Pure: the same document and paper always give the same pages,
// so the page count and the contents page numbers are known before anything renders.

import { PAPERS, GRIDS } from './papers.mjs';

const chunk = (items, size) => {
  const out = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
};

/** Returns the list of page descriptors, in order. Page numbers are index + 1. */
export function paginate(doc, paperId) {
  const paper = PAPERS[paperId];
  const per = paper.portraits[0] * paper.portraits[1];
  const pages = [{ type: 'cover' }, { type: 'contents', entries: [] }];
  const sections = [];
  const open = (title) => sections.push({ title, page: pages.length + 1 });

  const staff = doc.staff || [];
  if (staff.length) {
    open('Faculty and staff');
    const parts = chunk(staff, per);
    parts.forEach((items, i) => pages.push({ type: 'staff', items, part: i + 1, parts: parts.length }));
  }
  for (const cls of doc.classes) {
    open(cls.name);
    const parts = chunk(cls.members, per);
    parts.forEach((items, i) => pages.push({ type: 'class', cls, items, part: i + 1, parts: parts.length }));
  }
  const group = (key, title, type) => {
    const list = doc[key] || [];
    if (!list.length) return;
    open(title);
    const size = GRIDS[key][0] * GRIDS[key][1];
    const parts = chunk(list, size);
    parts.forEach((items, i) => pages.push({ type, items, part: i + 1, parts: parts.length }));
  };
  group('events', 'The year in pictures', 'events');
  group('superlatives', 'Superlatives', 'superlatives');
  group('memories', 'Memories', 'memories');
  const sig = doc.signatures || { pages: 2 };
  if (sig.pages > 0) {
    open('Signatures');
    for (let i = 0; i < sig.pages; i++) pages.push({ type: 'signatures', part: i + 1, parts: sig.pages, prompt: sig.prompt });
  }
  pages.push({ type: 'back' });
  pages[1].entries = sections;
  return pages;
}
