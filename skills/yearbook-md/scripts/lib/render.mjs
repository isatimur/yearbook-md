// Render a yearbook document to one self-contained HTML file.
// Every page is a fixed-size .page element, so the print output has exactly one sheet per page.
// A small inline script shrinks any text that does not fit its box (data-fit="ok" on <html>).

import fs from 'node:fs';
import path from 'node:path';
import { esc, langDir, initials, hash } from './text.mjs';
import { PAPERS, GRIDS, DEFAULT_PAPER } from './papers.mjs';
import { PHOTO_TYPES } from './validate.mjs';
import { paginate } from './layout.mjs';
import { THEMES, THEME_IDS, DEFAULT_THEME } from '../themes/index.mjs';

const BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact;-webkit-text-size-adjust:100%}
body{background:#d9d8d3;min-height:100vh;display:flex;flex-direction:column;align-items:center;gap:28px;padding:28px 12px}
.page{position:relative;flex:none;width:var(--w);height:var(--h);overflow:hidden;display:flex;flex-direction:column;
  font-size:calc(var(--k) * 10pt);line-height:1.35;overflow-wrap:anywhere;break-after:page;page-break-after:always;
  background:var(--bg);color:var(--ink);font-family:var(--fb);padding:var(--pad);box-shadow:0 2px 4px rgba(0,0,0,.1),0 18px 40px rgba(0,0,0,.18)}
.page:last-child{break-after:auto;page-break-after:auto}
.fit{font-size:calc(1em * var(--fs,1))}
.run{display:flex;justify-content:space-between;gap:1em;flex:none;font-size:.7em;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);position:relative;z-index:1}
.pg-head{flex:none;text-align:center;margin:1.1em 0 1.2em;position:relative;z-index:1}
.ttl{font-family:var(--fh);font-size:2.2em;line-height:1.1}
.sub{font-size:.85em;color:var(--muted);margin-top:.35em}
.orn{display:block;margin:0 auto .3em;width:3.2em;height:3.2em;color:var(--accent)}
.pg-body{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;position:relative;z-index:1;container-type:size}
.folio{flex:none;text-align:center;font-size:.74em;letter-spacing:.14em;margin-top:.9em;color:var(--muted);position:relative;z-index:1}
.grid{flex:1 1 auto;min-height:0;display:grid;align-content:start;grid-template-columns:repeat(var(--cols),minmax(0,1fr));
  grid-template-rows:repeat(var(--rows),calc((100cqh - (var(--fr) - 1) * var(--gap)) / var(--fr)));gap:var(--gap)}
.tile{display:flex;flex-direction:column;min-height:0;min-width:0;text-align:center}
.ph{flex:1 1 0;min-height:0;position:relative;overflow:hidden}
.ph img{width:100%;height:100%;object-fit:cover;display:block}
.mono{position:absolute;inset:0;display:grid;place-items:center;font-family:var(--fh);font-size:3.4em;line-height:1;letter-spacing:.02em;color:var(--on);
  background:linear-gradient(155deg,var(--tf),color-mix(in srgb,var(--tf) 62%,#000))}
.t0{--tf:var(--p0)}.t1{--tf:var(--p1)}.t2{--tf:var(--p2)}.t3{--tf:var(--p3)}.t4{--tf:var(--p4)}.t5{--tf:var(--p5)}
.cap{flex:none;height:5.7em;overflow:hidden;padding-top:.55em}
.nm{display:block;font-weight:700;line-height:1.2}
.qt{display:block;font-style:italic;font-size:.82em;line-height:1.28;margin-top:.28em;color:var(--muted)}
.role{display:block;font-size:.76em;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);margin-top:.2em}
.ev{display:flex;flex-direction:column;min-height:0;min-width:0}
.ev .ph{background:var(--tile)}
.evcap{flex:none;height:6.6em;overflow:hidden;padding-top:.7em}
.evcap h3{font-family:var(--fh);font-size:1.2em;line-height:1.2}
.evcap .dt{display:block;font-size:.74em;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);margin-top:.2em}
.evcap p{font-size:.88em;line-height:1.35;margin-top:.35em;color:var(--muted)}
.ill{position:absolute;inset:0;width:100%;height:100%}
.ill .a{fill:var(--i1)}.ill .b{fill:var(--i2)}.ill .c{fill:var(--i3)}.ill .d{fill:var(--i4)}
.sup{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;min-height:0;min-width:0;padding:.7em .9em;overflow:hidden}
.sup .st{font-size:.88em;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);font-weight:700;line-height:1.25}
.sup .sw{font-family:var(--fh);font-size:1.5em;line-height:1.2;margin-top:.3em}
.mem{display:flex;flex-direction:column;justify-content:center;min-height:0;min-width:0;padding:.9em 1.1em;overflow:hidden}
.mem p{font-family:var(--fh);font-size:1.3em;line-height:1.35}
.mem footer{font-size:.76em;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);margin-top:.6em}
.sg{position:relative;min-height:0;min-width:0}
.sg::before{content:"";position:absolute;left:0;right:0;bottom:1.1em;border-bottom:.08em solid var(--line)}
.sg::after{content:"\\00d7";position:absolute;left:.2em;bottom:1.25em;font-size:1.1em;color:var(--muted)}
.prompt{font-size:.9em;color:var(--muted);font-style:italic}
.toc{list-style:none;flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:flex-start;gap:.35em;max-width:34em;width:100%;margin:0 auto}
.toc a{display:flex;align-items:baseline;gap:.5em;color:inherit;text-decoration:none;font-size:1.5em;padding:.4em 0}
.toc .dots{flex:1;border-bottom:.12em dotted var(--muted);transform:translateY(-.25em);opacity:.7}
.toc .n{font-family:var(--fh);font-weight:700}
.pg-cover,.pg-back{align-items:center;justify-content:center;text-align:center}
.crest{width:15em;height:15em;margin-bottom:1em;color:var(--accent);position:relative;z-index:1}
.kick{font-size:.95em;letter-spacing:.4em;text-transform:uppercase;position:relative;z-index:1}
.school-box{width:82%;height:13.5em;display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative;z-index:1;margin:.6em 0}
.school{font-family:var(--fh);font-size:4.4em;line-height:1.02;font-weight:700}
.year{font-family:var(--fh);font-size:1.6em;letter-spacing:.2em;position:relative;z-index:1}
.motto{font-style:italic;margin-top:1.4em;max-width:26em;color:var(--muted);position:relative;z-index:1}
.preview{display:flex;flex-direction:column;align-items:center;gap:12px}
.preview figcaption{font:500 14px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif;color:#26282c}
.preview figcaption span{color:#5f6368;font-weight:400}
.preview .page{zoom:.5}
.pv-row{display:flex;gap:10px}
body.pv{flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:36px}
@media print{
  html,body{width:var(--page-w)}
  body{background:none;padding:0;display:block;min-height:0}
  .page{box-shadow:none}
}`;

const FIT_SCRIPT = `(function(){function over(e){return e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1}
function fit(){var bad=0;document.querySelectorAll('.fit').forEach(function(e){var s=1;e.style.setProperty('--fs','1');while(over(e)&&s>0.5){s=Math.round((s-0.04)*100)/100;e.style.setProperty('--fs',String(s));}e.setAttribute('data-scale',String(s));if(over(e))bad++;});
document.querySelectorAll('.page').forEach(function(p){if(over(p))bad++;});document.documentElement.setAttribute('data-fit',bad?'overflow':'ok');}
fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);addEventListener('load',fit);addEventListener('beforeprint',fit);})();`;

function pickTheme(id) {
  const theme = THEMES[id];
  if (!theme) throw new Error(`unknown theme "${id}"; use one of: ${THEME_IDS.join(', ')}`);
  return theme;
}

function pickPaper(id) {
  const paper = PAPERS[id];
  if (!paper) throw new Error(`unknown paper "${id}"; use one of: ${Object.keys(PAPERS).join(', ')}`);
  return paper;
}

function fontLink(themes) {
  const families = [...new Set(themes.flatMap((t) => t.fonts || []))];
  if (!families.length) return '';
  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&amp;')}&amp;display=swap">`;
}

// ---- Drawn pieces (all strokes and fills come from theme colours) ----

/** A laurel wreath with an open book inside. Decorative. */
export function crest() {
  const leaves = [];
  const pt = (a, r) => [50 + r * Math.cos((a * Math.PI) / 180), 52 + r * Math.sin((a * Math.PI) / 180)];
  for (let i = 0; i < 8; i++) {
    const a = 106 + i * 15; // degrees along the arc, bottom to top on the left
    for (const [r, tilt] of [[40, -32], [30, 32]]) {
      const [x, y] = pt(a, r + (r > 35 ? 0 : 1));
      leaves.push(`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6.2" ry="2.6" transform="rotate(${a + 90 + tilt} ${x.toFixed(1)} ${y.toFixed(1)})"/>`);
    }
  }
  const [x0, y0] = pt(98, 35);
  const [x1, y1] = pt(232, 35);
  const half = `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A35 35 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>${leaves.join('')}`;
  return `<svg class="crest" viewBox="0 0 100 100" aria-hidden="true" fill="currentColor"><g>${half}</g><g transform="translate(100 0) scale(-1 1)">${half}</g>` +
    `<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M50 42C43 38 35 38 29 40V62C35 60 43 60 50 64C57 60 65 60 71 62V40C65 38 57 38 50 42Z"/><path d="M50 42V64"/></g></svg>`;
}

/** A small laurel ornament for page heads. */
function orn() {
  return `<svg class="orn" viewBox="0 0 100 100" aria-hidden="true" fill="currentColor">${crest().replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`;
}

/** A drawn scene for an event without a photo. Four variants, picked by position. */
function scene(i) {
  const v = i % 4;
  const art = [
    '<rect class="a" width="120" height="80"/><circle class="d" cx="86" cy="26" r="11"/><path class="b" d="M0 56C22 36 40 40 62 52C80 40 100 38 120 50V80H0Z"/><path class="c" d="M0 68C26 56 52 58 78 66C94 60 108 60 120 64V80H0Z"/>',
    '<rect class="a" width="120" height="80"/><path class="c" d="M0 66H120V80H0Z"/><rect class="d" x="30" y="14" width="3" height="54"/><path class="b" d="M33 16L78 28L33 42Z"/><path class="d" d="M33 16L78 28L33 42Z" opacity=".25"/>',
    '<rect class="c" width="120" height="80"/><circle class="d" cx="30" cy="24" r="10"/><circle class="c" cx="35" cy="21" r="9"/><circle class="a" cx="70" cy="14" r="1.6"/><circle class="a" cx="96" cy="28" r="1.6"/><circle class="a" cx="58" cy="34" r="1.2"/><path class="b" d="M0 60L20 46L40 58L66 40L92 58L120 44V80H0Z"/>',
    '<rect class="a" width="120" height="80"/><path class="c" d="M0 64H120V80H0Z"/><rect class="b" x="24" y="34" width="72" height="30"/><path class="d" d="M18 36L60 14L102 36Z"/><rect class="c" x="53" y="46" width="14" height="18"/><rect class="d" x="32" y="42" width="9" height="9"/><rect class="d" x="79" y="42" width="9" height="9"/>',
  ][v];
  return `<svg class="ill" viewBox="0 0 120 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${art}</svg>`;
}

// ---- Page builders ----

function photoUri(rel, baseDir) {
  const ext = path.extname(rel).toLowerCase();
  const mime = PHOTO_TYPES[ext];
  if (!mime) throw new Error(`photo "${rel}" must be a png, jpg, webp or gif file`);
  const file = path.resolve(baseDir, rel);
  let buf;
  try { buf = fs.readFileSync(file); } catch { throw new Error(`cannot read photo ${rel}: no such file (looked in ${baseDir})`); }
  return `data:${mime};base64,${buf.toString('base64')}`;
}

function tile(person, ctx, { sub } = {}) {
  const name = person.name;
  const tint = hash(name) % 6;
  const inner = person.photo
    ? `<img src="${photoUri(person.photo, ctx.baseDir)}" alt="${esc(name)}">`
    : `<span class="mono" aria-hidden="true">${esc(initials(name))}</span>`;
  return `<figure class="tile t${tint}"><div class="ph">${inner}</div><figcaption class="cap fit"><b class="nm" dir="auto">${esc(name)}</b>` +
    (sub ? `<span class="role" dir="auto">${esc(sub)}</span>` : '') +
    (person.quote ? `<q class="qt" dir="auto">${esc(person.quote)}</q>` : '') + '</figcaption></figure>';
}

function chrome(doc, n, inner, cls, extra = '') {
  return `<section class="page ${cls}" id="p${n}" data-page="${n}"${extra}>
<header class="run"><span dir="auto">${esc(doc.school)}</span><span dir="auto">${esc(doc.year)}</span></header>
${inner}
<footer class="folio">${n}</footer>
</section>`;
}

/** A grid of cells. Rows keep the size of a full page, so a short last page does not stretch its cells. */
const grid = ([cols, full], items) => `<div class="grid" style="--cols:${cols};--fr:${full};--rows:${Math.max(1, Math.ceil(items.length / cols))}">${items.join('')}</div>`;
const head = (title, sub) => `<div class="pg-head">${orn()}<h2 class="ttl" dir="auto">${esc(title)}</h2>${sub ? `<p class="sub" dir="auto">${esc(sub)}</p>` : ''}</div>`;
const more = (p) => (p.parts > 1 ? ` (${p.part} of ${p.parts})` : '');

function buildPage(p, n, doc, paper, ctx) {
  switch (p.type) {
    case 'cover':
      return `<section class="page pg-cover" id="p${n}" data-page="${n}">
<div class="frame" aria-hidden="true"></div>${crest()}
<p class="kick">The Yearbook</p>
<div class="school-box fit"><h1 class="school" dir="auto">${esc(doc.school)}</h1></div>
<p class="year" dir="auto">${esc(doc.year)}</p>
${doc.motto ? `<p class="motto" dir="auto">${esc(doc.motto)}</p>` : ''}
</section>`;
    case 'contents':
      return chrome(doc, n, `${head('Contents')}<div class="pg-body"><ol class="toc">${p.entries
        .map((e) => `<li><a href="#p${e.page}"><span class="tt" dir="auto">${esc(e.title)}</span><span class="dots"></span><span class="n">${e.page}</span></a></li>`).join('')}</ol></div>`, 'pg-contents');
    case 'staff':
      return chrome(doc, n, `${head('Faculty and staff', p.parts > 1 ? `${p.part} of ${p.parts}` : '')}<div class="pg-body">${grid(paper.portraits, p.items.map((s) => tile(s, ctx, { sub: s.role })))}</div>`, 'pg-people pg-staff');
    case 'class':
      return chrome(doc, n, `${head(p.cls.name, [p.cls.teacher, p.parts > 1 ? `${p.part} of ${p.parts}` : ''].filter(Boolean).join(' · '))}<div class="pg-body">${grid(paper.portraits, p.items.map((m) => tile(m, ctx)))}</div>`, 'pg-people pg-class');
    case 'events': {
      const cells = p.items.map((e, i) => `<article class="ev"><div class="ph">${e.photo ? `<img src="${photoUri(e.photo, ctx.baseDir)}" alt="${esc(e.title)}">` : scene(i + (p.part - 1) * 4)}</div>` +
        `<div class="evcap fit"><h3 dir="auto">${esc(e.title)}</h3>${e.date ? `<span class="dt" dir="auto">${esc(e.date)}</span>` : ''}${e.caption ? `<p dir="auto">${esc(e.caption)}</p>` : ''}</div></article>`);
      return chrome(doc, n, `${head('The year in pictures', more(p).replace(/[()]/g, '').trim())}<div class="pg-body">${grid(GRIDS.events, cells)}</div>`, 'pg-events');
    }
    case 'superlatives': {
      const cells = p.items.map((s) => `<div class="sup fit"><span class="st" dir="auto">${esc(s.title)}</span>${s.winners.map((w) => `<span class="sw" dir="auto">${esc(w)}</span>`).join('')}</div>`);
      return chrome(doc, n, `${head('Superlatives', more(p).replace(/[()]/g, '').trim())}<div class="pg-body">${grid(GRIDS.superlatives, cells)}</div>`, 'pg-sups');
    }
    case 'memories': {
      const cells = p.items.map((m) => `<blockquote class="mem fit"><p dir="auto">${esc(m.text)}</p>${m.by ? `<footer dir="auto">${esc(m.by)}</footer>` : ''}</blockquote>`);
      return chrome(doc, n, `${head('Memories', more(p).replace(/[()]/g, '').trim())}<div class="pg-body">${grid(GRIDS.memories, cells)}</div>`, 'pg-mems');
    }
    case 'signatures':
      return chrome(doc, n, `<div class="pg-head">${orn()}<h2 class="ttl">Signatures</h2><p class="prompt" dir="auto">${esc(p.prompt || 'Sign here. Write a line. Draw something.')}</p></div><div class="pg-body">${grid([2, 5], Array.from({ length: 10 }, () => '<div class="sg"></div>'))}</div>`, 'pg-sigs');
    case 'back':
      return `<section class="page pg-back" id="p${n}" data-page="${n}"><div class="frame" aria-hidden="true"></div>${crest()}<p class="year" dir="auto">${esc(doc.school)}</p><p class="kick" style="margin-top:.8em">${esc(doc.year)}</p></section>`;
    default:
      throw new Error(`unknown page type ${p.type}`);
  }
}

function pageStyle(paper, theme, doc, themes) {
  const lang = doc.lang || 'en';
  return { lang, dir: langDir(lang), css: `@page{size:${paper.w}mm ${paper.h}mm;margin:0}
:root{--page-w:${paper.w}mm;--page-h:${paper.h}mm}
${BASE_CSS}
${themes.map((t) => t.css).join('\n')}` };
}

function shell({ doc, themes, paper, body, webfonts, cls = '' }) {
  const { lang, dir, css } = pageStyle(paper, null, doc, themes);
  return `<!doctype html>
<html lang="${esc(lang)}" dir="${dir}" data-fit="pending">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(doc.school)} ${esc(doc.year)}: Yearbook</title>
${webfonts ? fontLink(themes) : ''}
<style>
${css}
</style>
</head>
<body${cls ? ` class="${cls}"` : ''}>
${body}
<script>${FIT_SCRIPT}</script>
</body>
</html>
`;
}

/** The page plan for a document, with page counts. Used by print-check and the CLI. */
export function plan(doc, paperId) {
  return paginate(doc, paperId || doc.paper || DEFAULT_PAPER);
}

function pagesHtml(doc, theme, paper, paperId, baseDir, only) {
  const style = `--w:${paper.w}mm;--h:${paper.h}mm;--k:${paper.k}`;
  const ctx = { baseDir: baseDir ?? process.cwd() };
  const pages = paginate(doc, paperId);
  return pages
    .map((p, i) => ({ p, n: i + 1 }))
    .filter(({ p }) => !only || only.includes(p.type))
    .map(({ p, n }) => buildPage(p, n, doc, paper, ctx).replace('<section class="page ', `<section class="page theme-${theme.id} `).replace('data-page=', `style="${style}" data-page=`))
    .join('\n');
}

/** Render the whole yearbook. Options override the document's theme and paper. */
export function renderYearbook(doc, { theme, paper, webfonts = true, baseDir } = {}) {
  const t = pickTheme(theme || doc.theme || DEFAULT_THEME);
  const paperId = paper || doc.paper || DEFAULT_PAPER;
  const p = pickPaper(paperId);
  return shell({ doc, themes: [t], paper: p, body: pagesHtml(doc, t, p, paperId, baseDir), webfonts });
}

/** The same yearbook in several themes, side by side: the cover and the first portrait page of each. */
export function renderPreview(doc, { themes = THEME_IDS, paper, webfonts = true, baseDir } = {}) {
  const list = themes.map(pickTheme);
  const paperId = paper || doc.paper || DEFAULT_PAPER;
  const p = pickPaper(paperId);
  const body = list
    .map((t) => {
      const sections = pagesHtml(doc, t, p, paperId, baseDir, ['cover', 'class']);
      const two = sections.split(/(?<=<\/section>)\n(?=<section)/).slice(0, 2).join('\n');
      return `<figure class="preview"><div class="pv-row">${two}</div><figcaption>${esc(t.id)} <span>· ${esc(t.label)}</span></figcaption></figure>`;
    })
    .join('\n');
  return shell({ doc, themes: list, paper: p, body, webfonts, cls: 'pv' });
}
