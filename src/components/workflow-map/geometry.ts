/**
 * All map geometry lives in one coordinate system (MAP_WIDTH x MAP_HEIGHT units). Cards, the key and
 * the connector layer are placed from these numbers, so connectors always meet the ports exactly and
 * the whole map scales as one piece.
 */
export const MAP_WIDTH = 1240;
export const MAP_HEIGHT = 300;
export const CARD_WIDTH = 190;

/** The card silhouette is drawn in a 220 x 170 box (see NodeCardArt). */
export const ART_WIDTH = 220;
export const ART_HEIGHT = 170;
export const CARD_HEIGHT = (CARD_WIDTH * ART_HEIGHT) / ART_WIDTH;

/** Port height and orb position inside the 220 x 170 art box. */
export const ART_PORT_Y = 94;
export const ART_ORB = { cx: 165, cy: 20, r: 20 } as const;

const NODE_COUNT = 6;
const PITCH = (MAP_WIDTH - CARD_WIDTH) / (NODE_COUNT - 1);
/** Odd-numbered cards sit low, even-numbered cards high: the reference zig-zag. */
const Y_HIGH = 58;
const Y_LOW = 112;

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export const nodeBox = (index: number): Box => ({
  x: index * PITCH,
  y: index % 2 === 0 ? Y_LOW : Y_HIGH,
  w: CARD_WIDTH,
  h: CARD_HEIGHT,
});

const portY = (box: Box) => box.y + (box.h * ART_PORT_Y) / ART_HEIGHT;
const round = (value: number) => value.toFixed(2);

/** Smooth S-curve from the right port of one card to the left port of the next. */
export function connectorPath(from: Box, to: Box): string {
  const startX = from.x + from.w;
  const startY = portY(from);
  const endX = to.x;
  const endY = portY(to);
  const handle = (endX - startX) * 0.5;
  return `M${round(startX)} ${round(startY)}C${round(startX + handle)} ${round(startY)} ${round(endX - handle)} ${round(endY)} ${round(endX)} ${round(endY)}`;
}

/** Floating priority key, anchored above the highlighted card. */
export const KEY_BOX = { offsetX: 0.16 * CARD_WIDTH, width: 150, height: 124, overlap: 18 } as const;

export const percent = (value: number, total: number): string => `${((value / total) * 100).toFixed(3)}%`;
