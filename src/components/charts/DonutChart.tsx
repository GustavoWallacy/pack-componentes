import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip as RechartsTooltip, type TooltipProps } from "recharts";
import { OTHERS_KEY, MAX_DONUT_PARTS, groupOthers } from "./groupOthers";
import { CHART_ANIMATION } from "@/components/animations/enterAnimation";
import { ChartTooltip } from "./ChartTooltip";
import type { ChartClickEvent } from "./AreaChart";

// Closed palette (literal classes, never interpolated). Slices are STATE
// (done, canceled...), so they use the semantic tokens.
export type SliceTone = "green" | "blue" | "amber" | "red" | "neutral";

const FILL: Record<SliceTone, string> = {
  green: "var(--semantic-up)",
  blue: "var(--series-1)",
  amber: "var(--semantic-warn)",
  red: "var(--semantic-down)",
  neutral: "var(--series-6)",
};
const SWATCH: Record<SliceTone, string> = {
  green: "bg-up",
  blue: "bg-series-1",
  amber: "bg-warn",
  red: "bg-down",
  neutral: "bg-series-6",
};

export type DonutSlice = {
  key: string;
  label: string;
  value: number;
  /** State color (closed palette). */
  tone?: SliceTone;
  /** Fixed DATA color per category (e.g. a channel color); wins over `tone`. */
  fill?: string;
  /** Extra tooltip lines between the value and the share (e.g. { label: "Orders", value: "313" }). */
  details?: { label: string; value: string }[];
};

export type DonutChartProps = {
  slices: DonutSlice[];
  /** Center number of the ring, already formatted (e.g. "40.6%"), and its label. Without it, the center is empty. */
  center?: { value: string; label: string };
  /** Thin line below the chart (e.g. "13 orders of 34 placed"). */
  footer?: string;
  empty?: string;
  /** Value in the legend and tooltip (e.g. currency); default = the number. */
  formatValue?: (v: number) => string;
  /** Name of the value line in the tooltip (default "Valor"; e.g. "Visitas"). */
  valueLabel?: string;
  /** Name of the share line in the tooltip. */
  shareLabel?: string;
  /** Label of the grouped "Others" slice. */
  othersLabel?: string;
  /** Click on the slice or the legend (cross-filter). */
  onSliceClick?: (slice: DonutSlice, event: ChartClickEvent) => void;
  /** Chosen keys: the other slices fade. */
  selected?: string[];
  /** false = legend without the % column (narrow card; the tooltip still shows it). */
  showPercent?: boolean;
  /**
   * % of each slice written on the ring, which becomes thick like a pie
   * (no center value). A slice under 5% gets none: it does not fit. Direction
   * is also pie-like: starts at 3 o'clock and turns counterclockwise (the
   * Recharts default, 0 -> 360deg); the thin ring starts at the top and turns
   * clockwise.
   */
  percentOnRing?: boolean;
  /** false = no animation. A dashboard with cross-filter passes `useAnimateOnEnter()` (animations/enterAnimation.ts). */
  animate?: boolean;
  /**
   * Part limit; default = the donut's (6). Above it the legend drops to 10px
   * and the ring shrinks a little so the rows fit without stretching the card.
   * On mobile (spare width, 40px touch row) it keeps the normal size.
   */
  maxParts?: number;
};

type SliceLabel = { cx?: number; cy?: number; midAngle?: number; innerRadius?: number; outerRadius?: number; percent?: number };

// Pie-style label (bold display font, white, soft shadow): the white of
// --texto-sobre-dado with the shadow --texto-sobre-dado-sombra reads over any
// slice color in every theme. At 60% of the ring thickness.
function RingLabel({ cx = 0, cy = 0, midAngle = 0, innerRadius = 0, outerRadius = 0, percent = 0 }: SliceLabel) {
  if (percent < 0.05) return null;
  const angle = (-midAngle * Math.PI) / 180;
  const r = innerRadius + (outerRadius - innerRadius) * 0.6;
  return (
    <text
      x={cx + r * Math.cos(angle)}
      y={cy + r * Math.sin(angle)}
      textAnchor="middle"
      dominantBaseline="central"
      fill="var(--texto-sobre-dado)"
      fontSize={11}
      fontWeight={700}
      className="pointer-events-none font-display [filter:drop-shadow(0_1px_2px_var(--texto-sobre-dado-sombra))]"
    >
      {pct1.format(percent)}
    </text>
  );
}

const pct = new Intl.NumberFormat("pt-BR", { style: "percent", maximumFractionDigits: 0 });
const pct1 = new Intl.NumberFormat("pt-BR", { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 });
const colorOf = (s: DonutSlice) => s.fill ?? FILL[s.tone ?? "neutral"];

// Color swatch: palette class for a state color; a data color goes in the
// `fill` of an SVG (attribute, not inline CSS).
function Swatch({ slice }: { slice: DonutSlice }) {
  if (!slice.fill) return <span className={`h-2 w-2 shrink-0 rounded-sm ${SWATCH[slice.tone ?? "neutral"]}`} />;
  return (
    <svg viewBox="0 0 8 8" aria-hidden className="h-2 w-2 shrink-0">
      <rect width="8" height="8" rx="2" fill={slice.fill} />
    </svg>
  );
}

type TipProps = TooltipProps<number, string> & Pick<DonutChartProps, "formatValue" | "valueLabel" | "shareLabel"> & { total: number };

// Chart tooltip (ChartTooltip): dot + slice name, value, details and share.
function Tip({ active, payload, total, formatValue, valueLabel = "Valor", shareLabel = "Participação" }: TipProps) {
  const s = payload?.[0]?.payload as DonutSlice | undefined;
  return (
    <ChartTooltip
      active={!!active && !!s}
      title={s?.label ?? ""}
      color={s ? colorOf(s) : undefined}
      lines={
        s
          ? [
              { label: valueLabel, value: formatValue ? formatValue(s.value) : s.value.toLocaleString("pt-BR") },
              ...(s.details ?? []),
              { label: shareLabel, value: pct1.format(total ? s.value / total : 0) },
            ]
          : []
      }
    />
  );
}

// Donut with a number in the center (inspired by "Donut Chart With Center
// Stats", 21st.dev, @sean0205). The legend is always visible with value and %
// (state colors alone do not pass a color-blindness test: identity comes from
// the label, not only the color). Per-category data color, click and fade.
export function DonutChart({
  slices, center, footer, empty = "Sem dados para este período.", formatValue, valueLabel, shareLabel, othersLabel = "Outros", onSliceClick,
  selected = [], showPercent = true, percentOnRing = false, animate = true, maxParts = MAX_DONUT_PARTS,
}: DonutChartProps) {
  // At most 6 parts: the 5 largest + "Others" (groupOthers.ts), unless `maxParts`.
  const parts = groupOthers(slices, maxParts, (value): DonutSlice => ({ key: OTHERS_KEY, label: othersLabel, value, tone: "neutral" }));
  const smallLegend = maxParts > MAX_DONUT_PARTS;
  const visible = parts.filter((s) => s.value > 0);
  const total = visible.reduce((sum, s) => sum + s.value, 0);
  const hasSelection = selected.length > 0;
  const faded = (s: DonutSlice) => hasSelection && !selected.includes(s.key);
  const fmt = (v: number) => (formatValue ? formatValue(v) : v.toLocaleString("pt-BR"));

  return (
    <div className="flex min-w-0 flex-col gap-3 [&_.recharts-sector]:outline-none" data-filter-source={onSliceClick ? "" : undefined}>
      <div className={`relative ${smallLegend ? "h-44 max-[949px]:h-52" : "h-52"}`}>
        {total > 0 ? (
          <ResponsiveContainer>
            <PieChart>
              <RechartsTooltip content={<Tip total={total} formatValue={formatValue} valueLabel={valueLabel} shareLabel={shareLabel} />} />
              <Pie
                data={visible}
                dataKey="value"
                nameKey="label"
                innerRadius={percentOnRing ? "38%" : "74%"}
                outerRadius="96%"
                label={percentOnRing ? RingLabel : undefined}
                labelLine={false}
                isAnimationActive={animate}
                {...CHART_ANIMATION}
                paddingAngle={2}
                cornerRadius={3}
                stroke="none"
                startAngle={percentOnRing ? 0 : 90}
                endAngle={percentOnRing ? 360 : -270}
                className={onSliceClick ? "cursor-pointer" : undefined}
                onClick={(d, _i, event) => onSliceClick?.(d.payload as DonutSlice, event as ChartClickEvent)}
              >
                {visible.map((s) => (
                  <Cell key={s.key} fill={colorOf(s)} fillOpacity={faded(s) ? 0.3 : 1} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-fg-3">{empty}</div>
        )}
        {total > 0 && center && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="mono text-2xl font-semibold tracking-tight text-fg-1">{center.value}</span>
            <span className="label-micro mt-1">{center.label}</span>
          </div>
        )}
      </div>

      <ul className={`flex flex-col ${smallLegend ? "gap-1" : "gap-1.5"}`}>
        {parts.map((s) => {
          const row = (
            <>
              <Swatch slice={s} />
              <span className={`min-w-0 flex-1 truncate text-left ${selected.includes(s.key) ? "font-semibold text-fg-1" : "text-fg-2"}`}>
                {s.label}
              </span>
              <span className="mono text-fg-1">{fmt(s.value)}</span>
              {showPercent && <span className="mono w-10 text-right text-fg-3">{pct.format(total ? s.value / total : 0)}</span>}
            </>
          );
          return (
            <li key={s.key} className={`${smallLegend ? "text-2xs max-[949px]:text-sm" : "text-sm"} transition-opacity duration-120 ${faded(s) ? "opacity-40" : ""}`}>
              {onSliceClick ? (
                <button
                  type="button"
                  onClick={(e) => onSliceClick(s, e)}
                  aria-pressed={selected.includes(s.key)}
                  data-filter-cross=""
                  className="-mx-1 flex w-[calc(100%+0.5rem)] items-center gap-2 rounded-sm px-1 hover:bg-acento-soft focus-visible:shadow-focus focus-visible:outline-none max-[949px]:min-h-10"
                >
                  {row}
                </button>
              ) : (
                <span className="flex items-center gap-2">{row}</span>
              )}
            </li>
          );
        })}
      </ul>
      {footer && <span className="helper">{footer}</span>}
    </div>
  );
}
