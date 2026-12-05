// Part limits for composition charts, so a long list does not stretch the
// card. Donut: at most 6 parts (the 5 largest + "Others"); horizontal bars:
// at most 8 (the 7 largest + "Others"). Vertical bars are a time series (one
// bar per day) and are not grouped. DonutChart and BarChart apply this on
// their own; a consumer that needs to handle clicks on "Others" can cut the
// list first with the same rule and limit.

export const MAX_DONUT_PARTS = 6;
export const MAX_BAR_PARTS = 8;
export const OTHERS_KEY = "OTHERS";

type Part = { key: string; label: string; value: number };

/**
 * Up to `maxParts` parts: if there are more, the `maxParts - 1` largest stay
 * (in their original order) and the rest becomes one "Others" part at the end.
 * An "Others" part that already comes in the list joins the rest (never two).
 */
export function groupOthers<T extends Part>(items: T[], maxParts: number, createOthers: (sum: number, rest: T[]) => T): T[] {
  if (items.length <= maxParts) return items;
  const candidates = items.filter((i) => i.key !== OTHERS_KEY);
  const keep = new Set(
    [...candidates].sort((a, b) => b.value - a.value).slice(0, maxParts - 1),
  );
  const rest = items.filter((i) => !keep.has(i));
  return [...items.filter((i) => keep.has(i)), createOthers(rest.reduce((s, i) => s + i.value, 0), rest)];
}
