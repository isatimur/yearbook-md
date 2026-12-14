// Midnight: a modern club yearbook. Deep ink-blue pages with soft glows, a lime accent,
// left-aligned wide headlines, large rounded portrait tiles.

export default {
  id: 'midnight',
  label: 'Midnight lime',
  mood: 'Modern club book: ink-blue pages, soft glows, lime accent, big rounded tiles.',
  fonts: ['Syne:wght@600;800', 'Instrument+Sans:wght@400;600'],
  css: `
.theme-midnight{--bg:#0d1230;--ink:#eef0ff;--muted:#a0a8d8;--accent:#c8ff3d;--line:#4a5398;--tile:#1a2152;--on:#0d1230;--pad:2.8em 2.8em 2em;--gap:1.1em;
  --fh:"Syne","Space Grotesk",system-ui,"Noto Sans Arabic","Noto Sans JP",sans-serif;--fb:"Instrument Sans",system-ui,"Noto Sans Arabic","Noto Sans JP",sans-serif;
  --p0:#c8ff3d;--p1:#7cf2d4;--p2:#ffb86b;--p3:#ff8fb1;--p4:#9fb4ff;--p5:#d6a8ff;--i1:#1a2152;--i2:#4a5398;--i3:#2a3a9a;--i4:#c8ff3d;
  background:radial-gradient(60% 38% at 92% 0,rgba(66,92,255,.55),transparent 70%),radial-gradient(50% 34% at 0 100%,rgba(130,50,200,.45),transparent 70%),#0d1230}
.theme-midnight .run{font-weight:600}
.theme-midnight .run span:first-child{color:var(--accent)}
.theme-midnight .orn{display:none}
.theme-midnight .pg-head{text-align:left;margin:1.4em 0 1.4em;padding-bottom:.7em;border-bottom:.1em solid var(--accent)}
.theme-midnight .ttl{font-weight:800;font-size:2.8em;text-transform:uppercase;letter-spacing:-.01em;line-height:1}
.theme-midnight .sub{color:var(--accent);font-weight:600;letter-spacing:.1em;text-transform:uppercase}
.theme-midnight .ph{border-radius:1.4em;background:var(--tile)}
.theme-midnight .mono{font-weight:800;font-size:3.6em;letter-spacing:-.02em;background:linear-gradient(155deg,var(--tf),color-mix(in srgb,var(--tf) 55%,#1a2152))}
.theme-midnight .cap{text-align:left;padding-left:.2em}
.theme-midnight .tile{text-align:left}
.theme-midnight .nm{font-family:var(--fh);font-weight:600;font-size:1.05em}
.theme-midnight .qt{font-style:normal;color:var(--muted)}
.theme-midnight .role{color:var(--accent)}
.theme-midnight .ev .ph{border-radius:1.4em}
.theme-midnight .evcap{padding-left:.2em}
.theme-midnight .evcap h3{font-weight:800;text-transform:uppercase}
.theme-midnight .sup{border-radius:1.4em;background:rgba(255,255,255,.06);border:.06em solid var(--line);align-items:flex-start;text-align:left;padding:.8em 1.2em}
.theme-midnight .sup .sw{font-weight:800;font-size:1.35em}
.theme-midnight .mem{border-radius:1.4em;background:rgba(255,255,255,.06);border:.06em solid var(--line)}
.theme-midnight .mem p{font-family:var(--fb);font-size:1.05em}
.theme-midnight .mem p::before{content:"\\201C";display:block;font-family:var(--fh);font-weight:800;font-size:2.4em;line-height:.6;color:var(--accent)}
.theme-midnight .sg::before{border-bottom-color:var(--line)}
.theme-midnight.pg-cover,.theme-midnight.pg-back{align-items:flex-start;justify-content:flex-end;text-align:left;padding-bottom:4em}
.theme-midnight .crest{width:8em;height:8em;margin-bottom:auto}
.theme-midnight .school-box{justify-content:flex-start;width:100%}
.theme-midnight .school{font-weight:800;text-transform:uppercase;letter-spacing:-.02em;font-size:4.8em;line-height:.95}
.theme-midnight .kick{color:var(--accent);font-weight:600;letter-spacing:.3em}
.theme-midnight .year{color:var(--accent);font-weight:800;font-size:2.2em;letter-spacing:0}
.theme-midnight .toc a{font-family:var(--fh);font-weight:600}
.theme-midnight .toc .n{color:var(--accent)}
`,
};
