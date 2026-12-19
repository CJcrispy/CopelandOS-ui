// Cloth colours, all dark enough for cream lettering.
const CLOTH_COLORS = [
  "#7a2e2a",
  "#2f4a3c",
  "#27405c",
  "#8a4b1f",
  "#4d3357",
  "#1f5557",
  "#6b5a1e",
  "#3d3a36",
  "#7d3350",
];

function hash(id: string) {
  let value = 0;
  for (const char of id) value = (value * 31 + char.charCodeAt(0)) >>> 0;
  return value;
}

/** Always the same colour for the same book. */
export function bookColor(id: string) {
  return CLOTH_COLORS[hash(id) % CLOTH_COLORS.length];
}

/** Spine thickness and height in px, so the shelf looks uneven but never changes. */
export function spineSize(id: string) {
  const value = hash(id);
  return {
    width: 38 + ((value >>> 4) % 4) * 5,
    height: 236 + ((value >>> 8) % 6) * 10,
  };
}

/**
 * Scroll position that centres each book when it is the open one. Only the spines before a book
 * count, because every other book is closed, so positions never depend on what is open now.
 */
export function shelfStops(
  spineWidths: number[],
  coverWidth: number,
  padding: number,
  viewWidth: number,
) {
  let left = padding;
  return spineWidths.map((width) => {
    const stop = left + (width + coverWidth) / 2 - viewWidth / 2;
    left += width;
    return stop;
  });
}

export function nearestIndex(stops: number[], position: number) {
  return stops.reduce(
    (best, stop, index) =>
      Math.abs(stop - position) < Math.abs(stops[best] - position) ? index : best,
    0,
  );
}
