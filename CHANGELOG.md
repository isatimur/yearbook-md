# Changelog

All notable changes to this project are listed here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-02

First release.

### Added

- Agent skill `yearbook-md` for Claude Code, Cursor, Codex and other agents. The skill asks for missing details, writes a JSON file, validates it, shows theme previews and renders the book.
- Zero-dependency Node CLI (Node 20 or newer) with the commands `validate`, `render`, `preview`, `pdf` and `themes`.
- Print-ready HTML yearbook: cover, contents, staff and class portrait grids, event pages, superlatives, memories, signature pages and a back cover. A4, US Letter and a square booklet.
- Monogram tiles for members without a photo, drawn scenes for events without one, and embedded photos when files are given.
- Five themes: `collegiate`, `varsity`, `scrapbook`, `gazette` and `midnight`.
- Six invented examples, including Arabic and mixed-script books.
- Right-to-left pages for Arabic, Hebrew, Persian and Urdu. All user text is escaped.
- Website on GitHub Pages, built from real engine output.

[Unreleased]: https://github.com/isatimur/yearbook-md/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/isatimur/yearbook-md/releases/tag/v0.1.0
