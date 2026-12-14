// Collegiate: a navy and gold hardcover. Caslon capitals, a double gold frame on every page,
// laurel ornaments, portraits matted in cream with a gold hairline.

export default {
  id: 'collegiate',
  label: 'Collegiate navy and gold',
  mood: 'Hardcover yearbook: Caslon small caps, double gold frames, laurel wreaths on parchment.',
  fonts: ['Libre+Caslon+Text:ital,wght@0,400;0,700;1,400', 'Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,700;1,8..60,400'],
  css: `
.theme-collegiate{--bg:#f8f2e3;--ink:#14213d;--muted:#5a6178;--accent:#a97f22;--line:#b9a064;--tile:#e9dfc4;--on:#f8f2e3;--pad:3.2em 3.4em 2.5em;--gap:1.2em;
  --fh:"Libre Caslon Text","Iowan Old Style",Georgia,"Noto Naskh Arabic","Noto Serif JP",serif;--fb:"Source Serif 4","Iowan Old Style",Georgia,"Noto Naskh Arabic","Noto Serif JP",serif;
  --p0:#1b2a4e;--p1:#2d4a6b;--p2:#4a3b5c;--p3:#2f5448;--p4:#6b3a3a;--p5:#3b4a73;--i1:#d7dfec;--i2:#2d4a6b;--i3:#14213d;--i4:#c9a13b}
.theme-collegiate::before{content:"";position:absolute;inset:1.35em;border:.14em solid var(--accent);pointer-events:none}
.theme-collegiate::after{content:"";position:absolute;inset:1.75em;border:.05em solid var(--accent);pointer-events:none}
.theme-collegiate.pg-cover,.theme-collegiate.pg-back{--bg:#14213d;--ink:#f6edd2;--muted:#d4c590;--accent:#d4aa4a}
.theme-collegiate .run{margin:0 .8em}
.theme-collegiate .ttl{font-variant:small-caps;letter-spacing:.07em;font-weight:700;color:var(--ink)}
.theme-collegiate .sub{font-style:italic}
.theme-collegiate .ph{box-shadow:0 0 0 .28em #fffaf0,0 0 0 .36em var(--accent);background:var(--tile)}
.theme-collegiate .ph img{filter:grayscale(.85) contrast(1.05)}
.theme-collegiate .mono{font-style:italic;font-weight:400;font-size:3.6em}
.theme-collegiate .mono::after{content:"";position:absolute;inset:.45em;border:.03em solid rgba(246,237,210,.45)}
.theme-collegiate .cap{padding-top:.75em}
.theme-collegiate .nm{font-family:var(--fh);font-size:1.02em;letter-spacing:.03em}
.theme-collegiate .role{font-style:normal}
.theme-collegiate .evcap{padding-top:.9em}
.theme-collegiate .sup{border:.06em solid var(--accent);background:#fffaf0}
.theme-collegiate .mem{border-left:.18em solid var(--accent);background:rgba(169,127,34,.07)}
.theme-collegiate .mem p{font-style:italic}
.theme-collegiate .school{font-variant:small-caps;letter-spacing:.04em;color:var(--ink)}
.theme-collegiate .kick{color:var(--accent)}
.theme-collegiate .year{color:var(--accent);letter-spacing:.34em}
.theme-collegiate .toc .n{color:var(--accent)}
`,
};
