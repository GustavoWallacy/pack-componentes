// Display order of chart types on screen. Same everywhere: in the option
// subtitle ("Donut or Bars") and in the TypePicker tiles. A catalog only says
// WHICH types a dataset accepts; the helper below sorts them in the canonical
// order, so no catalog shows its own order.

export const TYPE_ORDER = ["donut", "line", "bar", "heatmap", "table"] as const;
export type ChartType = (typeof TYPE_ORDER)[number];

/** The accepted types, in screen order. */
export function inScreenOrder<T extends ChartType>(types: readonly T[]): T[] {
  return TYPE_ORDER.filter((t): t is T => (types as readonly ChartType[]).includes(t));
}
