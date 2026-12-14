# Yearbook JSON

One yearbook is one JSON object. The JSON Schema is in [../schema.json](../schema.json). Any field not listed is an error.

## Top level

| Field | Required | Type | Limit | What it holds |
| --- | --- | --- | --- | --- |
| `school` | yes | text | 60 characters | The school or club name. |
| `year` | yes | text | 9 characters | `2026` or `2025-26`. |
| `classes` | yes | list | 12 classes | Classes or groups. See below. |
| `motto` | no | text | 80 characters | Shown on the cover. |
| `staff` | no | list | 24 people | Teachers and staff. |
| `events` | no | list | 24 events | The year in pictures. |
| `superlatives` | no | list | 24 | "Best laugh" and its winners. |
| `memories` | no | list | 36 | Short quotes for the memories page. |
| `signatures` | no | object | | `{ "pages": 0 to 6, "prompt": "text up to 100 characters" }`. Default 2 pages. |
| `theme` | no | text | | `collegiate`, `varsity`, `scrapbook`, `gazette` or `midnight`. Default `collegiate`. See [themes.md](themes.md). |
| `paper` | no | text | | `a4`, `letter` or `square`. Default `a4`. |
| `lang` | no | language tag | | Default `en`. `ar`, `he`, `fa` and `ur` set the page right to left. |
| `$schema` | no | URL | | Lets editors check the file. |

## Class

| Field | Required | Limit |
| --- | --- | --- |
| `name` | yes | 40 characters |
| `teacher` | no | 50 characters |
| `members` | yes | 1 to 120 people |

## Person (a member, or a staff member)

| Field | Required | Limit | What it holds |
| --- | --- | --- | --- |
| `name` | yes | 40 characters | Shown under the portrait. The monogram uses the first and last initial. |
| `quote` | no | 90 characters | A short line in quotation marks. |
| `photo` | no | png, jpg, webp or gif, under 4 MB | Path relative to the JSON file. Without it the page shows a monogram tile. |
| `role` | staff only | 40 characters | "Maths", "Head teacher". |

## Event, superlative, memory

- Event: `title` (50), `date` (30), `caption` (160), `photo`. Without a photo the page shows a drawn scene.
- Superlative: `title` (40) and `winners` (1 to 3 names, 40 characters each).
- Memory: `text` (200) and `by` (40).

## Pages

The engine builds the pages in this order: cover, contents, staff, each class, the year in pictures, superlatives, memories, signatures, back cover. A section with no entries is left out. Portrait grids hold nine people per page on A4 and Letter, eight on the square booklet. The contents page lists the true page numbers.

Names, quotes and captions that do not fit their box shrink in small steps. `validate` rejects text over the limits, so the shrink stays small.

## Example

```json
{
  "school": "Fernhill Academy",
  "year": "2026",
  "classes": [
    { "name": "Class 6A", "teacher": "Ms Ines Barakat", "members": [
      { "name": "Amara Okafor", "quote": "Small steps, long road." },
      { "name": "Mateo Reyes", "photo": "photos/mateo.jpg" }
    ] }
  ],
  "superlatives": [{ "title": "Best laugh", "winners": ["Amara Okafor"] }],
  "memories": [{ "text": "We kept running in the rain.", "by": "Mateo R." }],
  "signatures": { "pages": 2 },
  "theme": "collegiate",
  "paper": "a4"
}
```
