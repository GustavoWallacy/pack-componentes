import { TOOLTIP_MATERIAL } from "@/components/tooltip/tooltipStyles";

export type ChartTooltipLine = {
  label: string;
  /** Already formatted (e.g. "$1,592.73", "43.1%"). */
  value: string;
  /** Series DATA color (e.g. "var(--series-1)"): becomes the small square on the left. */
  color?: string;
  /** Short comparison to the right of the value (e.g. "+120 vs avg", "-0.6pp"). */
  delta?: { text: string; positive: boolean };
};

export type ChartTooltipBoxProps = {
  /** Header (e.g. "October 7 (Wednesday)", the slice name). */
  title: string;
  /** With a color: dot + uppercase title (donut slice style). */
  color?: string;
  lines: ChartTooltipLine[];
};

function Swatch({ color, round }: { color: string; round?: boolean }) {
  // Data color goes in the SVG `fill` attribute (not inline CSS, accepts var()).
  return (
    <svg viewBox="0 0 10 10" aria-hidden className="h-2.5 w-2.5 shrink-0">
      <rect width="10" height="10" rx={round ? 5 : 2.5} fill={color} />
    </svg>
  );
}

// Content of a chart tooltip: title, lines with the series color, value and a
// delta vs average. The value stays in fg-1 and the color goes on the small
// square: series color as text does not reach 4.5:1 contrast in every theme.
// Positioning: ChartTooltip (follows the pointer) or the chart's own balloon.
export function ChartTooltipBox({ title, color, lines }: ChartTooltipBoxProps) {
  return (
    <div className={`flex min-w-56 flex-col gap-1.5 p-3 ${TOOLTIP_MATERIAL}`}>
      <span className={`flex items-center gap-2 text-xs font-semibold text-fg-1 ${color ? "uppercase tracking-wide" : ""}`}>
        {color && <Swatch color={color} round />}
        {title}
      </span>
      {lines.length > 0 && (
        <div className="flex flex-col gap-1 border-t border-[color:var(--line-1)] pt-1.5">
          {lines.map((l) => (
            <div key={l.label} className="flex items-center justify-between gap-3">
              <span className="flex min-w-0 items-center gap-2">
                {l.color && <Swatch color={l.color} />}
                <span className="truncate text-xs text-fg-2">{l.label}</span>
              </span>
              <span className="flex shrink-0 items-baseline gap-2">
                <span className="mono text-xs font-semibold text-fg-1">{l.value}</span>
                {l.delta && <span className={`mono text-2xs ${l.delta.positive ? "text-up" : "text-down"}`}>{l.delta.text}</span>}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
