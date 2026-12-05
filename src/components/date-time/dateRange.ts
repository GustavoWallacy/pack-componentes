// Contract of the date-range field (DateRangePicker). Values travel as ISO
// `yyyy-MM-dd` strings and are formatted by slicing the string, never through
// `new Date(iso)` (which shifts the day in negative-offset time zones).

/** Interval in ISO `yyyy-MM-dd`. */
export type DateRange = { from: string; to: string };
export type DateRangePreset = { id: string; label: string; range: DateRange };

/** yyyy-MM-dd -> MM/dd */
export const shortDate = (iso: string) => `${iso.slice(5, 7)}/${iso.slice(8, 10)}`;
/** yyyy-MM-dd -> MM/dd/yyyy */
export const fullDate = (iso: string) => `${shortDate(iso)}/${iso.slice(0, 4)}`;

/** Field label: the shortcut name, or "10/01 – 10/16" (a single day: "10/16/2026"). */
export function dateRangeLabel(r: DateRange, presets: DateRangePreset[]): string {
  const shortcut = presets.find((s) => s.range.from === r.from && s.range.to === r.to);
  if (shortcut) return shortcut.label;
  if (r.from === r.to) return fullDate(r.from);
  return r.from.slice(0, 4) === r.to.slice(0, 4) ? `${shortDate(r.from)} – ${shortDate(r.to)}` : `${fullDate(r.from)} – ${fullDate(r.to)}`;
}
