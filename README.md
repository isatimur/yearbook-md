# yearbook-md

[![CI](https://github.com/isatimur/yearbook-md/actions/workflows/ci.yml/badge.svg)](https://github.com/isatimur/yearbook-md/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/isatimur/yearbook-md)](https://github.com/isatimur/yearbook-md/releases)
[![Website](https://img.shields.io/badge/site-isatimur.github.io-17181b)](https://isatimur.github.io/yearbook-md/)

Give your agent the class list and memories, get a printable yearbook.

![Two yearbook pages in the collegiate theme: a grid of monogram portraits, and four event pictures](site/shots/collegiate-class.jpg)

yearbook-md is an agent skill for Claude Code, Cursor, Codex and other coding agents, with a zero-dependency Node CLI. Website: https://isatimur.github.io/yearbook-md/

## What it does

- Turns a class list and a few memories into a small JSON file, and the JSON into one print-ready HTML book.
- Builds the whole book: cover, contents, portrait grids per class, event pages, superlatives, a memories page and signature pages.
- Prints on A4, US Letter or a square booklet, one sheet per page. Portrait grids paginate cleanly.
- Gives every member without a photo a monogram tile. The engine never draws a face.
- Fits long names, quotes and captions to their boxes.
- Ships five themes, each with its own type, frame and layout.
- Escapes all user text, and sets right-to-left pages for Arabic, Hebrew, Persian and Urdu.
- Runs on Node 20 or newer with no dependencies. Playwright is optional, for PDF export.

## Install

Claude Code:

```text
/plugin marketplace add isatimur/yearbook-md
/plugin install yearbook-md@yearbook-md
```

Cursor, Codex and other agents ([skills.sh](https://skills.sh)):

```bash
npx skills add isatimur/yearbook-md
```

Command line (Node 20 or newer):

```bash
npx github:isatimur/yearbook-md render yearbook.json --out yearbook.html
```

## Ask your agent

> Make a yearbook for Fernhill Academy, class of 2026. Two classes, the sports day photos, and a memory from each teacher.

The skill will:

1. Ask for the details it does not have yet.
2. Write a small JSON file next to your notes.
3. Validate it and fix every problem it finds.
4. Show your book in every theme, so you can pick one.
5. Render the pages and open them for you to print.

The skill never invents names, quotes or captions, and never uses a stock face.

## Themes

| | | | | |
| --- | --- | --- | --- | --- |
| ![Collegiate theme: navy and gold, monogram portraits](site/shots/collegiate-class.jpg) **collegiate**: navy and gold hardcover | ![Varsity theme: maroon stripes and slab capitals](site/shots/varsity-class.jpg) **varsity**: letterman stripes | ![Scrapbook theme: taped polaroids on graph paper](site/shots/scrapbook-class.jpg) **scrapbook**: taped polaroids | ![Gazette theme: newspaper columns](site/shots/gazette-class.jpg) **gazette**: school newspaper | ![Midnight theme: ink-blue pages with a lime accent](site/shots/midnight-class.jpg) **midnight**: ink blue and lime |

More in [skills/yearbook-md/references/themes.md](skills/yearbook-md/references/themes.md).

## Use the CLI

From a clone, run `node cli/yearbook-md.mjs <command>`. Elsewhere, use `npx github:isatimur/yearbook-md <command>`.

```text
yearbook-md validate <yearbook.json>
yearbook-md render   <yearbook.json> [--theme collegiate|varsity|scrapbook|gazette|midnight] [--paper a4|letter|square] [--out yearbook.html]
yearbook-md preview  <yearbook.json> [--themes a,b] [--out previews.html]
yearbook-md pdf      <yearbook.html> [--out yearbook.pdf]    # only when Playwright is installed
yearbook-md themes
```

Photos are optional. Name a file in `photo`, relative to the JSON file, and the engine embeds it. Without one, the page shows a monogram.

The input format is in [skills/yearbook-md/references/schema.md](skills/yearbook-md/references/schema.md) and [schema/yearbook-md.schema.json](schema/yearbook-md.schema.json). The example in [examples/](examples/) is fictional.

## Develop

Run `npm install` once. It fetches [skill-kit](https://github.com/isatimur/skill-kit), which runs the checks below.

```bash
npm test             # engine, XSS, CLI and repo tests (node --test)
npm run check        # manifests, versions, layout, site links, npm pack contents
npm run print-check  # every example x theme x paper prints the planned page count (needs Playwright)
npm run site         # rebuild site/examples, site/shots and the sitemap (needs Playwright)
npm run og           # rebuild og.png, the favicons and the plugin icon (needs Playwright)
npm run shots        # screenshot the site at 1440, 768 and 390 px (needs Playwright)
```

Set `PLAYWRIGHT_PATH` if Playwright is installed where Node cannot find it. See [CONTRIBUTING.md](CONTRIBUTING.md).

## More agent skills

[presentation-md](https://github.com/isatimur/presentation-md) (slide decks), [menu-md](https://github.com/isatimur/menu-md) (menus), [invoice-md](https://github.com/isatimur/invoice-md) (invoices) and [certificate-md](https://github.com/isatimur/certificate-md) (certificates).

## License

MIT. See [LICENSE](LICENSE). Report security problems in private, as [SECURITY.md](SECURITY.md) explains.
