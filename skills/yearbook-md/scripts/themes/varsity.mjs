// Varsity: a letterman jacket. Slab capitals, a maroon stripe band across every page,
// chunky rounded portrait frames, condensed team-roster names.

export default {
  id: 'varsity',
  label: 'Varsity maroon stripe',
  mood: 'Letterman jacket: slab capitals, maroon and gold stripes, rounded locker-room frames.',
  fonts: ['Alfa+Slab+One', 'Barlow:wght@400;600', 'Barlow+Condensed:wght@600;700'],
  css: `
.theme-varsity{--bg:#fff6e2;--ink:#2a1717;--muted:#6a5850;--accent:#a3152d;--line:#a3152d;--tile:#f0dfc0;--on:#fff6e2;--pad:4.4em 2.8em 2.2em;--gap:1.1em;
  --fh:"Alfa Slab One","Rockwell","Roboto Slab",Georgia,"Noto Sans Arabic",serif;--fb:"Barlow","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif;
  --p0:#a3152d;--p1:#12355b;--p2:#1d6a4f;--p3:#6a2c70;--p4:#b5481a;--p5:#2f3e46;--i1:#ffe7a8;--i2:#a3152d;--i3:#12355b;--i4:#f2b705}
.theme-varsity::before{content:"";position:absolute;left:0;right:0;top:0;height:2.7em;background:var(--accent);box-shadow:0 .5em 0 #fff6e2,0 1em 0 #12355b,0 1.2em 0 #fff6e2}
.theme-varsity.pg-cover,.theme-varsity.pg-back{--bg:#a3152d;--ink:#fff6e2;--muted:#ffd9a8;--accent:#f2b705}
.theme-varsity.pg-cover::before,.theme-varsity.pg-back::before{background:#12355b;box-shadow:0 .5em 0 #f2b705,0 1em 0 #fff6e2,0 1.2em 0 #a3152d}
.theme-varsity .run{position:absolute;top:.85em;left:2.8em;right:2.8em;color:#fff6e2;font-family:"Barlow Condensed","Barlow",sans-serif;font-weight:700;font-size:.8em;letter-spacing:.22em}
.theme-varsity .orn{display:none}
.theme-varsity .pg-head::before{content:"\\2605  \\2605  \\2605";display:block;color:#12355b;font-size:.7em;letter-spacing:.5em;margin-bottom:.4em}
.theme-varsity .ttl{text-transform:uppercase;letter-spacing:.05em;color:var(--accent);text-shadow:.05em .05em 0 #f2b705;font-weight:400}
.theme-varsity .sub{font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#12355b}
.theme-varsity .ph{border:.26em solid var(--ink);border-radius:1em;background:var(--tile)}
.theme-varsity .mono{font-size:3.2em;font-weight:400}
.theme-varsity .nm{font-family:"Barlow Condensed","Barlow",sans-serif;font-size:1.22em;text-transform:uppercase;letter-spacing:.08em;line-height:1.1}
.theme-varsity .qt{font-style:normal;font-weight:600}
.theme-varsity .role{color:#12355b;font-weight:600}
.theme-varsity .ev .ph{border-radius:1em}
.theme-varsity .evcap h3{text-transform:uppercase;font-weight:400;letter-spacing:.03em;color:var(--accent)}
.theme-varsity .sup{background:#12355b;color:#fff6e2;border-radius:1em;border:.22em solid #f2b705}
.theme-varsity .sup .st{color:#f2b705;font-family:"Barlow Condensed",sans-serif;font-size:.95em}
.theme-varsity .sup .sw{font-weight:400;text-transform:uppercase;letter-spacing:.03em;font-size:1.15em}
.theme-varsity .mem{border:.2em solid var(--accent);border-radius:1em;background:#fff}
.theme-varsity .mem p{font-family:var(--fb);font-weight:600;font-size:1.08em}
.theme-varsity .school{font-weight:400;text-transform:uppercase;text-shadow:.04em .04em 0 #12355b;font-size:4em}
.theme-varsity .kick{font-family:"Barlow Condensed",sans-serif;font-weight:700;color:#f2b705;font-size:1.2em}
.theme-varsity .year{color:#f2b705;font-weight:400}
.theme-varsity .toc .n{color:var(--accent)}
.theme-varsity .toc .tt{font-family:"Barlow Condensed",sans-serif;font-weight:700;text-transform:uppercase;letter-spacing:.08em}
`,
};
