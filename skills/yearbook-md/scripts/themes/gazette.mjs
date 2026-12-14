// Gazette: a school newspaper. Blackletter masthead, Old Standard text, newsprint grey portraits,
// ruled columns, one red ink.

export default {
  id: 'gazette',
  label: 'Gazette newsprint',
  mood: 'School newspaper: blackletter masthead, ruled columns, greyscale portraits, one red ink.',
  fonts: ['Old+Standard+TT:ital,wght@0,400;0,700;1,400', 'UnifrakturCook:wght@700'],
  css: `
.theme-gazette{--bg:#f3efe4;--ink:#171717;--muted:#4c4943;--accent:#8c1c13;--line:#171717;--tile:#d9d5c9;--on:#f3efe4;--pad:2.6em 2.8em 2em;--gap:1.1em;
  --fh:"Old Standard TT","Times New Roman",Georgia,"Noto Naskh Arabic","Noto Serif JP",serif;--fb:"Old Standard TT","Times New Roman",Georgia,"Noto Naskh Arabic","Noto Serif JP",serif;
  --p0:#2b2b2b;--p1:#454545;--p2:#353535;--p3:#575757;--p4:#1f1f1f;--p5:#666;--i1:#e5e1d5;--i2:#9b968a;--i3:#4c4943;--i4:#171717}
.theme-gazette.pg-cover,.theme-gazette.pg-back{--pad:3em}
.theme-gazette .run{border-bottom:.07em solid var(--ink);padding-bottom:.4em;font-weight:700;letter-spacing:.22em}
.theme-gazette .orn{display:none}
.theme-gazette .pg-head{margin:.8em 0 1em;border-top:.32em double var(--ink);border-bottom:.07em solid var(--ink);padding:.45em 0 .4em}
.theme-gazette .ttl{text-transform:uppercase;letter-spacing:.14em;font-size:2.1em;font-weight:700}
.theme-gazette .sub{font-style:italic;color:var(--accent)}
.theme-gazette .grid{clip-path:inset(0 0 0 .12em);column-gap:0}
.theme-gazette .tile{border-left:.06em solid var(--ink);padding:0 .8em;text-align:left}
.theme-gazette .ph{border:.06em solid var(--ink);background:var(--tile)}
.theme-gazette .ph img{filter:grayscale(1) contrast(1.12)}
.theme-gazette .mono{font-style:italic;font-weight:400;font-size:3.2em;background:linear-gradient(155deg,#6b675d,#2a2926)}
.theme-gazette .cap{padding-top:.45em}
.theme-gazette .nm{font-size:.94em;text-transform:uppercase;letter-spacing:0;line-height:1.1;border-bottom:.05em solid var(--ink);padding-bottom:.15em}
.theme-gazette .qt{font-size:.8em;line-height:1.2;color:var(--ink);margin-top:.3em}
.theme-gazette .role{color:var(--accent);font-style:italic;text-transform:none;letter-spacing:0;font-size:.85em}
.theme-gazette .ev{border-left:.06em solid var(--ink);padding:0 .9em}
.theme-gazette .ev .ph{border:.06em solid var(--ink)}
.theme-gazette .ev .ill{filter:grayscale(1)}
.theme-gazette .evcap h3{text-transform:uppercase;letter-spacing:.05em;border-bottom:.05em solid var(--ink);padding-bottom:.15em}
.theme-gazette .evcap p{color:var(--ink)}
.theme-gazette .evcap .dt{font-style:italic;text-transform:none;letter-spacing:0;font-size:.86em}
.theme-gazette .sup{border:.06em solid var(--ink);margin:0 -.06em -.06em 0}
.theme-gazette .sup .sw{font-style:italic}
.theme-gazette .mem{border-left:.06em solid var(--ink);padding:.6em 1em}
.theme-gazette .mem p{font-style:italic;font-size:1.1em}
.theme-gazette .mem p::first-letter{font-size:2.4em;font-weight:700;float:left;line-height:.8;padding:.05em .08em 0 0;color:var(--accent)}
.theme-gazette .sg::before{border-bottom-width:.06em}
.theme-gazette .cover-rule{display:none}
.theme-gazette .school{font-family:"UnifrakturCook","Old English Text MT","Old Standard TT",serif;font-weight:700;font-size:4.6em;line-height:1.05;letter-spacing:0}
.theme-gazette .kick{font-weight:700;border-top:.32em double var(--ink);border-bottom:.07em solid var(--ink);padding:.5em 1.4em .45em;letter-spacing:.4em}
.theme-gazette .year{color:var(--accent);letter-spacing:.26em;font-size:1.7em}
.theme-gazette .toc .n{color:var(--accent)}
.theme-gazette .toc .tt{text-transform:uppercase;letter-spacing:.08em;font-weight:700;font-size:.92em}
`,
};
