export type PrintDimensions = { w: number; h: number };
export type PrintPosition = { x: number; y: number; pw: number; r: number };

// A loose photo collage, with deterministic placement shared by SSR and dragging.
export const columnQueries = [
  [2, "(max-width: 565.98px)"],
  [3, "(min-width: 566px) and (max-width: 934.98px)"],
  [4, "(min-width: 935px)"],
] as const;

export const columnsNow = () =>
  columnQueries.find(([, query]) => window.matchMedia(query).matches)?.[0] ?? 4;

export function pileLayout(prints: PrintDimensions[], columns: number) {
  let seed = 7 + prints.length;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const cell = 1 / columns;
  const items: PrintPosition[] = [];
  const offsets = [0.14, 0, 0.19, 0.06];
  const bottoms = Array.from({ length: columns }, (_, i) => (offsets[i] ?? 0) * cell);
  let maxBottom = 0;

  prints.forEach((print, index) => {
    // Stagger the first prints, then tuck each new one into the shortest stack.
    const column = index < columns ? index : bottoms.indexOf(Math.min(...bottoms));
    const ratio = print.w / print.h;
    const proportion = Math.min(1.04, Math.max(0.7, Math.sqrt(ratio) * 1.01));
    const pw = cell * proportion * (0.97 + random() * 0.06);
    const ph = pw / ratio;
    const center = 0.5 + (column + 0.5 - columns / 2) * cell * 0.9;
    const x = center - pw / 2 + (random() - 0.5) * cell * 0.09;
    const y = bottoms[column] + (random() - 0.5) * cell * 0.07;
    const r = (index === 0 ? -1 : 1) * (random() - 0.5) * 12;
    items.push({ x, y, pw, r });
    bottoms[column] = y + ph - Math.min(ph * 0.16, cell * 0.14);

    // Include the rotated corners when reserving space for the pile and its stickers.
    const angle = (r * Math.PI) / 180;
    const rotatedHeight = ph * Math.cos(angle) + pw * Math.abs(Math.sin(angle));
    maxBottom = Math.max(maxBottom, y + ph / 2 + rotatedHeight / 2);
  });
  return { items, h: maxBottom };
}
