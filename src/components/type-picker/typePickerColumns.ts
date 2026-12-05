// Grid of the TypePicker: the tiles fill the full width - one column per
// option, up to 3 (with a number preview, up to 2 so the number fits whole).
// Two options split the row in half instead of being squeezed into a third each.

/** How many columns the grid has for `count` options. */
export function typePickerColumns(count: number, withPreview: boolean): 1 | 2 | 3 {
  return Math.max(1, Math.min(count, withPreview ? 2 : 3)) as 1 | 2 | 3;
}

/** Literal class of each grid (the build strips interpolated class names). */
export const COLUMN_CLASS: Record<1 | 2 | 3, string> = { 1: "grid-cols-1", 2: "grid-cols-2", 3: "grid-cols-3" };
