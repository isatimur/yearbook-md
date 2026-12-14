// Paper sizes in millimetres, and how many cells each grid holds on that paper.
// k scales every em-based size from the A4 design (210 mm wide).

export const PAPERS = {
  a4: { w: 210, h: 297, label: 'A4', k: 1, portraits: [3, 3] },
  letter: { w: 215.9, h: 279.4, label: 'US Letter', k: 1.028, portraits: [3, 3] },
  square: { w: 200, h: 200, label: 'Square booklet (200 mm)', k: 0.952, portraits: [4, 2] },
};
export const PAPER_IDS = Object.keys(PAPERS);
export const DEFAULT_PAPER = 'a4';

// [columns, rows] for the other grids. The same on every paper.
export const GRIDS = { events: [2, 2], superlatives: [2, 4], memories: [2, 3] };
