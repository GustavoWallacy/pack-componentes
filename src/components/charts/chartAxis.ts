/**
 * Y axis ticks (vertical): 0 up to the first "round" value >= the maximum, in
 * ~4 integer steps of 1, 2 or 5 x 10^n: the same layout as the AreaChart axis
 * (Recharts, `allowDecimals={false}`).
 */
export function yAxisTicks(maximum: number): number[] {
  if (maximum <= 0) return [0, 1];
  const raw = maximum / 4;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = Math.max(1, [1, 2, 5, 10].map((m) => m * power).find((s) => s >= raw) ?? 10 * power);
  const top = Math.ceil(maximum / step) * step;
  return Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step);
}

const oneDecimal = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });

/**
 * Axis number used by EVERY chart of the pack ("80 mil, 60 mil..."): thousands in
 * "mil" and millions in "mi", with up to 1 decimal; below one thousand, the plain
 * number. No currency symbol: the full value stays in the tooltip. It is the
 * default `formatAxis` of AreaChart and, once the scale passes one thousand,
 * of BarChart (below that it uses the consumer's `format`, which keeps the
 * unit: "20%", "$500").
 */
export function abbreviateAxis(v: number): string {
  const abs = Math.abs(v);
  // Non-breaking space: Recharts wraps axis ticks at a normal space ("1" / "mil").
  if (abs >= 1_000_000) return `${oneDecimal.format(v / 1_000_000)}\u00a0mi`;
  if (abs >= 1_000) return `${oneDecimal.format(v / 1_000)}\u00a0mil`;
  return oneDecimal.format(v);
}

/**
 * Previous-period line on the vertical BarChart: ONE smooth path through the
 * value of each day, at the center of that day's bar. Same curve as Recharts'
 * `type="monotone"` (AreaChart): monotone cubic interpolation along X
 * (Fritsch–Carlson), so it never overshoots between two points.
 * Coordinates with 2 decimals (the SVG needs no more).
 */
export function comparisonPath(points: { x: number; y: number }[]): string {
  const r2 = (v: number) => Math.round(v * 100) / 100;
  const n = points.length;
  if (n === 0) return "";
  if (n < 3) return points.map((p, i) => `${i === 0 ? "M" : "L"}${r2(p.x)} ${r2(p.y)}`).join(" ");

  // Slope of each segment, then the tangent at each point.
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    const dx = points[i + 1].x - points[i].x;
    d.push(dx === 0 ? 0 : (points[i + 1].y - points[i].y) / dx);
  }
  const m: number[] = [d[0]];
  for (let i = 1; i < n - 1; i++) m.push(d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2);
  m.push(d[n - 2]);
  // Fritsch–Carlson: limit the tangents so the curve stays monotone per segment.
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const s = a * a + b * b;
    if (s > 9) {
      const t = 3 / Math.sqrt(s);
      m[i] = t * a * d[i];
      m[i + 1] = t * b * d[i];
    }
  }

  let path = `M${r2(points[0].x)} ${r2(points[0].y)}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const h = (p1.x - p0.x) / 3;
    path += ` C${r2(p0.x + h)} ${r2(p0.y + m[i] * h)} ${r2(p1.x - h)} ${r2(p1.y - m[i + 1] * h)} ${r2(p1.x)} ${r2(p1.y)}`;
  }
  return path;
}

/** One X axis label of the vertical bars: the lines to write, or `null` when skipped. */
export type XAxisLabel = string[] | null;

/** Minimum breathing room between two neighboring labels (px). */
const LABEL_GAP = 6;
/** Minimum distance between day/hour labels that get skipped ("01/10") (px). */
const SKIP_SPACING = 40;
/** Below this width per bar, cutting the name with "..." leaves nothing readable: skip (px). */
const MIN_CUT = 24;

function inTwoLines(label: string, measure: (t: string) => number): string[] {
  const words = label.split(" ").filter(Boolean);
  let best = [label];
  let smallest = Infinity;
  for (let i = 1; i < words.length; i++) {
    const lines = [words.slice(0, i).join(" "), words.slice(i).join(" ")];
    const widest = Math.max(...lines.map(measure));
    if (widest < smallest) [smallest, best] = [widest, lines];
  }
  return best;
}

function cut(line: string, limit: number, measure: (t: string) => number): string {
  if (measure(line) <= limit) return line;
  let n = line.length - 1;
  while (n > 1 && measure(`${line.slice(0, n).trimEnd()}…`) > limit) n--;
  return `${line.slice(0, n).trimEnd()}…`;
}

/**
 * X axis labels of the vertical bars. Two neighbors fit when half of each plus
 * the gap fits in the distance between centers (`slot`, the width of a bar
 * with its gap). Tries, in this order:
 * 1. one line;
 * 2. two lines, breaking at the space that leaves both shortest;
 * 3. text names: two lines, anything wider than the bar cut with "..." (the
 *    bar's tooltip shows the full name);
 * 4. one label every `step` bars: days and hours ("01/10" is never cut).
 * `measure` = width in px of a text in the axis font.
 */
export function xAxisLabels(labels: string[], slot: number, measure: (t: string) => number): XAxisLabel[] {
  const width = (lines: string[]) => Math.max(0, ...lines.map(measure));
  const fit = (blocks: string[][]) =>
    blocks.every((b, i) => i === 0 || (width(blocks[i - 1]) + width(b)) / 2 + LABEL_GAP <= slot);
  const oneLine = labels.map((r) => [r]);
  if (fit(oneLine)) return oneLine;
  const two = labels.map((r) => inTwoLines(r, measure));
  if (fit(two)) return two;
  const limit = slot - LABEL_GAP;
  if (limit >= MIN_CUT && labels.every((r) => /\p{L}/u.test(r))) {
    return two.map((b) => b.map((l) => cut(l, limit, measure)));
  }
  const ws = labels.map(measure);
  const fitsStep = (p: number) =>
    ws.every((w, i) => i % p !== 0 || i + p >= ws.length || (w + ws[i + p]) / 2 + LABEL_GAP <= p * slot);
  let step = Math.max(1, Math.ceil(SKIP_SPACING / slot));
  while (step < labels.length && !fitsStep(step)) step++;
  return oneLine.map((b, i) => (i % step === 0 ? b : null));
}
