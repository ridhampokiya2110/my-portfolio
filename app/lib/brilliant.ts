/**
 * Crown geometry of a round brilliant, seen from above: 1 table, 8 bezels,
 * 8 stars and 16 upper girdles. Facets are listed in the order a cutter
 * makes them, so "cut the first n" always gives a believable half-made stone.
 */

type Point = [number, number];

export interface Facet {
  /** Indexes into the 32 points returned by `stonePoints`. */
  corners: number[];
  /** Direction the facet faces, in radians. `null` is the flat table. */
  faces: number | null;
}

const EIGHTH = Math.PI / 4;

/** How far each of the 16 outline points sits from true round in the rough. */
const ROUGH = [
  1.04, 0.9, 1.08, 0.98, 0.84, 1.0, 1.1, 0.92, 0.98, 0.82, 0.96, 1.08, 1.02,
  0.86, 0.94, 1.1,
];

const table = (k: number) => k % 8;
const star = (k: number) => 8 + ((k + 8) % 8);
const girdle = (k: number) => 16 + ((k + 16) % 16);

const each = <T,>(n: number, fn: (k: number) => T) =>
  Array.from({ length: n }, (_, k) => fn(k));

// Opposite sides are worked in turn, as on a real wheel.
const TURN = [0, 4, 2, 6, 1, 5, 3, 7];

export const FACETS: Facet[] = [
  { corners: each(8, table), faces: null },
  ...TURN.map((k) => ({
    corners: [table(k), star(k - 1), girdle(k * 2), star(k)],
    faces: k * EIGHTH,
  })),
  ...TURN.map((k) => ({
    corners: [table(k), star(k), table(k + 1)],
    faces: (k + 0.5) * EIGHTH,
  })),
  ...TURN.flatMap((k) => [
    {
      corners: [star(k), girdle(k * 2), girdle(k * 2 + 1)],
      faces: (k + 0.25) * EIGHTH,
    },
    {
      corners: [star(k), girdle(k * 2 + 1), girdle(k * 2 + 2)],
      faces: (k + 0.75) * EIGHTH,
    },
  ]),
];

/** 8 table corners, 8 star corners, 16 girdle points. Radius 46 around 0,0. */
export function stonePoints(roundness: number, turn: number): Point[] {
  const at = (radius: number, angle: number): Point => [
    Math.cos(angle + turn) * radius * 46,
    Math.sin(angle + turn) * radius * 46,
  ];
  return [
    ...each(8, (k) => at(0.54, k * EIGHTH)),
    ...each(8, (k) => at(0.75, (k + 0.5) * EIGHTH)),
    ...each(16, (k) =>
      at(ROUGH[k] + (1 - ROUGH[k]) * roundness, (k * EIGHTH) / 2)
    ),
  ];
}

/** Polished facets take the colour of the light passing through: one hue, five depths. */
const polished = (hue: number) => [
  `oklch(0.32 0.13 ${hue})`,
  `oklch(0.5 0.17 ${hue})`,
  `oklch(0.68 0.13 ${hue})`,
  `oklch(0.87 0.06 ${hue})`,
  "#FFFFFF",
];
const UNCUT = ["#6E7889", "#7F899A", "#929BAB"];

/** Light is fixed and the stone turns, so facets flash as they pass it. */
export function facetFill(index: number, cut: boolean, turn: number, hue = 264): string {
  const { faces } = FACETS[index];
  if (!cut) {
    const grain = Math.cos((faces ?? 0.6) * 2 + 0.9);
    return UNCUT[Math.round(((grain + 1) / 2) * (UNCUT.length - 1))];
  }
  if (faces === null) return `oklch(0.93 0.04 ${hue})`;
  const direct = Math.cos(faces + turn + 2.2);
  const bounced = Math.cos(faces * 3 - turn * 2 + index);
  const light = (direct * 0.55 + bounced * 0.45 + 1) / 2;
  const tones = polished(hue);
  return tones[Math.min(tones.length - 1, Math.floor(light * tones.length))];
}

/** Facets finished when `chapter` of `total` is reached. */
export function facetsCut(chapter: number, total: number): number {
  if (chapter <= 0) return 1;
  return Math.max(1, Math.round((Math.min(chapter, total) / total) * FACETS.length));
}
