export type PrintDimensions = { w: number; h: number };
export type PrintPosition = { x: number; y: number; pw: number; r: number };

// Adapted from gskril/gregskril.com: deterministic placement shared by SSR and dragging.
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
  let y = 0;
  let maxBottom = 0;

  for (let row = 0; row * columns < prints.length; row++) {
    const rowItems = prints.slice(row * columns, row * columns + columns);
    const shift =
      ((columns - rowItems.length) * cell) / 2 +
      (row % 2 ? cell * 0.08 : -cell * 0.04);
    let rowHeight = 0;
    rowItems.forEach((print, index) => {
      const landscape = print.w >= print.h;
      const pw = cell * (landscape ? 0.98 : 0.76) * (0.94 + random() * 0.1);
      const ph = (pw * print.h) / print.w;
      const x = Math.min(
        1 - pw + 0.015,
        Math.max(
          -0.015,
          shift +
            index * cell +
            (cell - pw) / 2 +
            (random() - 0.5) * cell * 0.22,
        ),
      );
      const yy =
        y + (random() - 0.5) * cell * 0.12 + (landscape ? cell * 0.1 : 0);
      items[row * columns + index] = { x, y: yy, pw, r: (random() - 0.5) * 13 };
      rowHeight = Math.max(rowHeight, ph);
      maxBottom = Math.max(maxBottom, yy + ph);
    });
    y += rowHeight * 0.8;
  }
  return { items, h: maxBottom };
}
