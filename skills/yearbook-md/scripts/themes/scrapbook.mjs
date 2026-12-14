// Scrapbook: graph paper, taped polaroids, sticky notes, felt-tip handwriting.

export default {
  id: 'scrapbook',
  label: 'Scrapbook polaroids',
  mood: 'Taped polaroids on graph paper, sticky-note superlatives, felt-tip handwriting.',
  fonts: ['Caveat:wght@500;700', 'Patrick+Hand'],
  css: `
.theme-scrapbook{--bg:#f1f6f3;--ink:#292833;--muted:#5d5b68;--accent:#0c8486;--line:#8fb3ae;--tile:#fff;--on:#fff;--pad:2.6em 2.6em 2em;--gap:1.5em;
  --fh:"Caveat","Segoe Print","Comic Sans MS",cursive;--fb:"Patrick Hand","Segoe Print","Comic Sans MS","Noto Sans Arabic","Noto Sans JP",sans-serif;
  --p0:#0c8486;--p1:#d9486f;--p2:#e08a1e;--p3:#6b5bd2;--p4:#2e8b57;--p5:#c2410c;--i1:#bfe3e0;--i2:#f5c84c;--i3:#0c8486;--i4:#ffffff;
  background-image:linear-gradient(rgba(12,132,134,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(12,132,134,.16) 1px,transparent 1px);background-size:5mm 5mm}
.theme-scrapbook .run{font-family:var(--fh);font-size:1em;letter-spacing:.05em;text-transform:none;font-weight:700}
.theme-scrapbook .orn{display:none}
.theme-scrapbook .ttl{font-size:3.3em;font-weight:700;color:var(--ink);line-height:1;transform:rotate(-1.5deg);display:inline-block;background:linear-gradient(transparent 62%,#ffe066 62%,#ffe066 92%,transparent 92%);padding:0 .2em}
.theme-scrapbook .sub{font-family:var(--fh);font-size:1.25em;margin-top:.2em}
.theme-scrapbook .tile{position:relative;background:#fff;padding:.6em .6em 0;box-shadow:0 .1em .2em rgba(0,0,0,.18),0 .5em 1.1em rgba(0,0,0,.12);transform:rotate(-1.3deg)}
.theme-scrapbook .tile:nth-child(3n+2){transform:rotate(1.2deg)}
.theme-scrapbook .tile:nth-child(3n){transform:rotate(-.4deg)}
.theme-scrapbook .tile::before{content:"";position:absolute;z-index:2;top:-.7em;left:50%;width:4.4em;height:1.4em;margin-left:-2.2em;background:rgba(255,214,102,.78);transform:rotate(-3deg);box-shadow:0 .05em .1em rgba(0,0,0,.12)}
.theme-scrapbook .tile:nth-child(even)::before{background:rgba(255,160,190,.72);transform:rotate(3deg)}
.theme-scrapbook .mono{font-size:3.4em;font-weight:700}
.theme-scrapbook .nm{font-family:var(--fh);font-size:1.35em;line-height:1.05}
.theme-scrapbook .qt{font-style:normal;font-size:.86em;line-height:1.2}
.theme-scrapbook .role{font-family:var(--fh);text-transform:none;letter-spacing:0;font-size:1em;color:var(--accent)}
.theme-scrapbook .cap{padding-top:.4em}
.theme-scrapbook .ev{position:relative;background:#fff;padding:.6em .6em 0;box-shadow:0 .1em .2em rgba(0,0,0,.18),0 .5em 1.1em rgba(0,0,0,.12);transform:rotate(-.9deg)}
.theme-scrapbook .ev:nth-child(even){transform:rotate(1deg)}
.theme-scrapbook .ev::before{content:"";position:absolute;z-index:2;top:-.7em;left:50%;width:4.4em;height:1.4em;margin-left:-2.2em;background:rgba(255,214,102,.78);transform:rotate(2deg)}
.theme-scrapbook .evcap h3{font-size:1.6em;line-height:1}
.theme-scrapbook .evcap p{color:var(--ink)}
.theme-scrapbook .sup{background:#fff29a;box-shadow:0 .1em .2em rgba(0,0,0,.2),0 .6em 1em rgba(0,0,0,.1);transform:rotate(-1.4deg)}
.theme-scrapbook .sup:nth-child(even){background:#c8f0e6;transform:rotate(1.2deg)}
.theme-scrapbook .sup .st{font-family:var(--fh);text-transform:none;letter-spacing:0;font-size:1.2em;color:var(--ink)}
.theme-scrapbook .sup .sw{font-size:1.7em;color:var(--accent)}
.theme-scrapbook .mem{background:#fff;box-shadow:0 .1em .2em rgba(0,0,0,.18);transform:rotate(.7deg)}
.theme-scrapbook .mem:nth-child(even){transform:rotate(-.8deg)}
.theme-scrapbook .mem p{font-size:1.45em;line-height:1.12}
.theme-scrapbook .mem footer{font-family:var(--fh);text-transform:none;letter-spacing:0;font-size:1.2em}
.theme-scrapbook .folio{font-family:var(--fh);font-size:1.1em}
.theme-scrapbook .sg::before{border-bottom-style:dashed}
.theme-scrapbook .school{font-weight:700;font-size:5.2em;transform:rotate(-3deg);line-height:.95}
.theme-scrapbook .kick{font-family:var(--fh);font-size:1.7em;letter-spacing:.05em;text-transform:none;color:var(--accent)}
.theme-scrapbook .year{font-size:2.4em;letter-spacing:.08em;background:#ffe066;padding:0 .3em;transform:rotate(2deg)}
.theme-scrapbook .motto{font-family:var(--fh);font-size:1.5em;font-style:normal}
.theme-scrapbook .toc a{font-family:var(--fh);font-size:1.7em}
`,
};
