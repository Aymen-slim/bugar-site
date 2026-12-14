export interface StackCallout {
  id: string;
  index: string;
  label: string;
  detail: string;
  side: 'left' | 'right';
  /** Normalized coordinates (0..1) inside the 16:9 canvas image frame — calibrated after inspecting the extracted exploded frame */
  anchorX: number;
  anchorY: number;
  /** Label Y target (0..1) in the 16:9 canvas image frame */
  labelY: number;
}

export interface ScrollChapter {
  id: string;
  number: string;
  navLabel: string;
  eyebrow: string;
  headline: string;
  subcopy: string;
  statTag: string;
  /** Scroll progress range (0..1) within the sticky stage */
  start: number;
  peak: number;
  end: number;
  /** Normalized jump target (0..1) when clicked from the chapter rail */
  jumpProgress: number;
}

export const SCROLL_CHAPTERS: ScrollChapter[] = [
  {
    id: 'hero',
    number: '01',
    navLabel: 'Hero',
    eyebrow: '00:00 · COURT-SIDE CRAFT',
    headline: 'BUILT LIKE AN ALL-STAR',
    subcopy:
      'Two 3oz prime chuck patties smashed paper-thin on a 450°F cast-iron flat-top, wrapped hot in crisp parchment.',
    statTag: '450°F CAST-IRON SEAR · DOUBLE DRY-AGED CHUCK',
    start: 0.0,
    peak: 0.025,
    end: 0.065,
    jumpProgress: 0.0,
  },
  {
    id: 'rotation',
    number: '02',
    navLabel: '360° Spin',
    eyebrow: '00:01 · THE SEAR PROFILE',
    headline: 'SMASHED TO PERFECTION',
    subcopy:
      'Every edge caramelizes into crisp lacy crust while sharp aged cheddar drapes seamlessly into the sear.',
    statTag: '360° PROFILE · MELTED SHARP CHEDDAR · LACY CRUST',
    start: 0.075,
    peak: 0.13,
    end: 0.24,
    jumpProgress: 0.095,
  },
  {
    id: 'exploded',
    number: '03',
    navLabel: 'The Stack',
    eyebrow: '00:02 · ANATOMY OF A CHAMPION',
    headline: 'THE STACK',
    subcopy:
      'Six calibrated layers engineered for crunch, melt, smoke, and acid in every single bite.',
    statTag: '6 PRECISION LAYERS · ZERO FILLER',
    start: 0.28,
    peak: 0.40,
    end: 0.51,
    jumpProgress: 0.40,
  },
  {
    id: 'combo',
    number: '04',
    navLabel: 'Combo',
    eyebrow: '00:03 · FULL COURT SPREAD',
    headline: 'GAME DAY COMBO',
    subcopy:
      'The flagship stack reassembled alongside twice-fried skin-on fries, house dipping cup, and a thick hand-spun milkshake.',
    statTag: 'BURGER + FRIES + HOUSE DIP + SHAKE · $16.50',
    start: 0.54,
    peak: 0.64,
    end: 0.72,
    jumpProgress: 0.64,
  },
  {
    id: 'overtime',
    number: '05',
    navLabel: 'Overtime',
    eyebrow: '00:04 – 00:06 · SEALED FOR TRAVEL',
    headline: 'OVERTIME',
    subcopy:
      'Vented architectural takeaway packaging locks in crisp sear and heat from our flat-top to your table.',
    statTag: 'ALL STAR BURGER · VENTED HOT-LOCK BOX',
    start: 0.75,
    peak: 0.90,
    end: 1.0,
    jumpProgress: 0.92,
  },
];

/** Calibrated directly against the actual extracted Exploded View keyframe layers */
export const STACK_CALLOUTS: StackCallout[] = [
  {
    id: 'bun',
    index: '01',
    label: 'TOASTED BRIOCHE CROWN',
    detail: 'Butter-griddled golden sesame bun',
    side: 'right',
    anchorX: 0.61,
    anchorY: 0.14,
    labelY: 0.17,
  },
  {
    id: 'bacon',
    index: '02',
    label: 'HICKORY SMOKED BACON',
    detail: 'Thick-cut double-smoked crisp strips',
    side: 'left',
    anchorX: 0.34,
    anchorY: 0.30,
    labelY: 0.36,
  },
  {
    id: 'patties',
    index: '03',
    label: 'DOUBLE SMASHED PATTIES',
    detail: 'Twin 3oz prime chuck · lacy seared edges',
    side: 'right',
    anchorX: 0.65,
    anchorY: 0.45,
    labelY: 0.45,
  },
  {
    id: 'cheese',
    index: '04',
    label: 'MELTED AGED CHEDDAR',
    detail: 'Double-draped sharp golden melt',
    side: 'left',
    anchorX: 0.35,
    anchorY: 0.59,
    labelY: 0.59,
  },
  {
    id: 'lettuce',
    index: '05',
    label: 'CRISP SHREDDED LETTUCE',
    detail: 'Ice-cold finely shaved iceberg crunch',
    side: 'right',
    anchorX: 0.65,
    anchorY: 0.72,
    labelY: 0.72,
  },
  {
    id: 'sauce',
    index: '06',
    label: 'ALL-STAR HOUSE SAUCE',
    detail: 'Tangy smoky court-side signature glaze',
    side: 'left',
    anchorX: 0.36,
    anchorY: 0.83,
    labelY: 0.83,
  },
];
