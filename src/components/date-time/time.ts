// Pure engine of TimePicker: typed text becomes "HH:mm" (24 h).

const two = (n: number) => String(n).padStart(2, "0");

/**
 * Parses what the user typed. Accepts "930", "0930", "1430", "14:30", "14h30",
 * "14h", "9", "14", "2:30 pm", "2pm", "12 am". Returns "HH:mm", or null if it
 * is not a valid time (the caller reverts to the previous value).
 */
export function parseTime(text: string): string | null {
  const t = text.trim().toLowerCase().replace(/\s+/g, " ");
  if (!t) return null;
  const m = /^(\d{1,4})(?:\s*[:h.]\s*(\d{1,2}))?\s*h?\s*(am|pm|a|p)?$/.exec(t);
  if (!m) return null;
  let [, h, min] = m;
  const period = m[3]?.[0];
  if (min === undefined) {
    // Digits only: 1-2 = hour; 3 = H + MM; 4 = HH + MM.
    if (h.length <= 2) min = "0";
    else {
      min = h.slice(-2);
      h = h.slice(0, -2);
    }
  } else if (h.length > 2) return null;
  let hour = Number(h);
  const minute = Number(min);
  if (min.length === 1 && m[2] !== undefined) return null; // "14:3" is ambiguous
  if (period) {
    if (hour < 1 || hour > 12) return null;
    if (period === "a") hour = hour === 12 ? 0 : hour;
    else hour = hour === 12 ? 12 : hour + 12;
  }
  if (hour > 23 || minute > 59) return null;
  return `${two(hour)}:${two(minute)}`;
}

/** Moves `delta` minutes, wrapping around the day (arrow keys). With no value, starts at 08:00. */
export function addMinutes(hhmm: string | null, delta: number): string {
  const [h, m] = (hhmm ?? "08:00").split(":").map(Number);
  const total = (((h * 60 + m + delta) % 1440) + 1440) % 1440;
  return `${two(Math.floor(total / 60))}:${two(total % 60)}`;
}

// ---- Allowed times (e.g. only hh:00 / hh:30, from 9h to 23h) -----------------

/** Hours and minutes the field accepts; without a grid, any time of day. */
export type TimeGrid = { hours: readonly number[]; minutes: readonly number[] };

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
const fromMinutes = (t: number) => `${two(Math.floor(t / 60))}:${two(t % 60)}`;

/** Every time of the grid, in order ("09:00", "09:30", ...). */
export function gridTimes({ hours, minutes }: TimeGrid): string[] {
  return [...hours].sort((a, b) => a - b).flatMap((h) => [...minutes].sort((a, b) => a - b).map((m) => `${two(h)}:${two(m)}`));
}

/**
 * Snaps a time to the grid: the nearest allowed time, up to half the smallest
 * interval of the grid (half hour -> up to 15 min: 14:10 -> 14:00, 14:20 ->
 * 14:30, 08:50 -> 09:00). Farther than that (07:00 on a grid starting at 9h)
 * returns null: the field reverts to the previous value.
 */
export function snapToGrid(hhmm: string, grid: TimeGrid): string | null {
  const times = gridTimes(grid).map(toMinutes);
  if (times.length === 0) return null;
  const step = times.length > 1 ? Math.min(...times.slice(1).map((t, i) => t - times[i])) : 60;
  const t = toMinutes(hhmm);
  let best = times[0];
  for (const x of times) if (Math.abs(x - t) < Math.abs(best - t) || (Math.abs(x - t) === Math.abs(best - t) && x > best)) best = x;
  return Math.abs(best - t) <= step / 2 ? fromMinutes(best) : null;
}

/** Arrow keys on a grid: the next/previous time, stopping at the ends. With no value, the first. */
export function stepInGrid(hhmm: string | null, delta: 1 | -1, grid: TimeGrid): string {
  const list = gridTimes(grid);
  const current = hhmm ? snapToGrid(hhmm, grid) : null;
  const i = current ? list.indexOf(current) : -1;
  if (i < 0) return list[0];
  return list[Math.min(Math.max(i + delta, 0), list.length - 1)];
}

/** "HH:mm:ss" or "HH:mm" -> "HH:mm"; empty -> null. */
export const shortTime = (time: string | null | undefined) => (time ? String(time).slice(0, 5) : null);
