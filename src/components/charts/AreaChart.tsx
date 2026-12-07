import { useId } from "react";
import type { ChartTooltipLine } from "./ChartTooltipBox";
import { CHART_ANIMATION } from "@/components/animations/enterAnimation";
import { ChartTooltip } from "./ChartTooltip";
import { abbreviateAxis, yAxisTicks } from "./chartAxis";
import {
  Area, AreaChart as RechartsAreaChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip as RechartsTooltip, XAxis, YAxis, type TooltipProps,
} from "recharts";

export type AreaChartPoint = {
  /** Short X axis label (e.g. "10/01"). */
  label: string;
  /** One series: the value. With `layers`: the day's total (sum of the layers). */
  value: number;
  /** Only with `layers`: the value of each layer, by the layer `key`. */
  values?: Record<string, number>;
  /** Tooltip title on hover (e.g. "Thu, 10/01"); defaults to the label. */
  tooltipTitle?: string;
  /** Point key for click/selection (e.g. the ISO date); defaults to the label. */
  key?: string;
};

/** Ctrl/Cmd on the click = add to the selection (dashboard cross-filter). */
export type ChartClickEvent = { ctrlKey?: boolean; metaKey?: boolean };

export type AreaChartLayer = { key: string; name: string; color: string };

export type AreaChartProps = {
  points: AreaChartPoint[];
  /** Series name in the tooltip (e.g. "Sales"). */
  seriesName: string;
  formatValue?: (v: number) => string;
  /** Y axis label; defaults to abbreviated (12000 -> "12k", chartAxis.ts). */
  formatAxis?: (v: number) => string;
  /** Click on a point (cross-filter). Without it, the chart is read-only. */
  onPointClick?: (point: AreaChartPoint, event: ChartClickEvent) => void;
  /** Keys of the chosen points: they get a marker, the others a dimmed dot. */
  selected?: string[];
  /** Dashed line at the average of the points. */
  showAverage?: boolean;
  /**
   * false = no animation. A dashboard with cross-filter passes
   * `useAnimateOnEnter()` (animations/enterAnimation.ts): animates on open and
   * never again on each click.
   */
  animate?: boolean;
  /**
   * STACKED areas (e.g. sales per day of each region). `color` is a DATA
   * color (e.g. "var(--series-1)"), not the theme accent. With layers the
   * chart gets a legend and the tooltip shows each layer + the total.
   */
  layers?: AreaChartLayer[];
  /**
   * Overlaid previous period: gray dashed line aligned point by point (1st day
   * with 1st day). `name` labels the line in the legend and the tooltip.
   */
  comparison?: { name: string; values: number[] };
  /** Label of the average line. */
  averageLabel?: string;
  /** Suffix of the delta in the tooltip ("+120 vs avg"). */
  vsAverageLabel?: string;
  /** Message when there are no points. */
  empty?: string;
};

const AXIS = { fill: "var(--fg-3)", fontSize: 10, fontFamily: "var(--font-mono)" };
const keyOf = (p: AreaChartPoint) => p.key ?? p.label;

const integer = (v: number) => Math.round(v).toLocaleString("pt-BR");

// "+120 vs avg" / "-$300 vs avg": distance from the point to the average line.
function deltaVsAverage(value: number, average: number, fmt: (v: number) => string, suffix: string) {
  const d = value - average;
  return { text: `${d >= 0 ? "+" : "−"}${fmt(Math.abs(d))} ${suffix}`, positive: d >= 0 };
}

type TipProps = TooltipProps<number, string> &
  Pick<AreaChartProps, "seriesName" | "formatValue" | "layers" | "comparison"> & { average: number; vsAverageLabel: string };

// Chart tooltip (ChartTooltip): point title, one line per layer in its color
// and the total with the delta vs the average.
function Tip({ active, payload, seriesName, formatValue, layers, average, comparison, vsAverageLabel }: TipProps) {
  const p = payload?.[0]?.payload as (AreaChartPoint & { previous?: number }) | undefined;
  const fmt = formatValue ?? ((v: number) => v.toLocaleString("pt-BR"));
  const delta = p && average > 0 ? deltaVsAverage(p.value, average, formatValue ?? integer, vsAverageLabel) : undefined;
  const lines: ChartTooltipLine[] = !p
    ? []
    : layers?.length
      ? [
          ...[...layers].reverse().map((s) => ({ label: s.name, value: fmt(p.values?.[s.key] ?? 0), color: s.color })),
          { label: seriesName, value: fmt(p.value), delta },
        ]
      : [
          { label: seriesName, value: fmt(p.value), color: "var(--accent-color)", delta },
          ...(comparison && p.previous !== undefined ? [{ label: comparison.name, value: fmt(p.previous), color: "var(--fg-3)" }] : []),
        ];
  return <ChartTooltip active={!!active && !!p} title={p ? (p.tooltipTitle ?? p.label) : ""} lines={lines} />;
}

// Area chart with gradient: same drawing as the KPI mini chart (line in the
// theme accent, 2px + gradient 30% -> 0), horizontal-only thin grid, reading
// cross + tooltip on hover. One series: the card title names it, no legend
// (with `layers`, a legend on top). Optional click on the point, chosen
// points and an average line. Layers are stacked, each in its data color;
// the average line and the selection follow the total.
export function AreaChart({
  points, seriesName, formatValue, formatAxis, onPointClick, selected = [], showAverage, animate = true, layers, comparison,
  averageLabel = "Média", vsAverageLabel = "vs média", empty = "Sem dados para este período.",
}: AreaChartProps) {
  const stacked = !!layers?.length;
  const withComparison = !!comparison && !stacked;
  const data = withComparison ? points.map((p, i) => ({ ...p, previous: comparison.values[i] ?? 0 })) : points;
  const gradientId = `area-${useId().replace(/:/g, "")}`;
  const average = showAverage && points.length > 0 ? points.reduce((s, p) => s + p.value, 0) / points.length : 0;
  const hasSelection = selected.length > 0;
  // An abbreviated axis with thousands ("25,5 mil") needs 48px; a small count fits in 28. The top tick counts: 910 rounds up to "1 mil".
  const largest = Math.max(0, ...points.map((p) => p.value), ...(withComparison ? comparison.values : []));
  const axisWidth = formatAxis || (yAxisTicks(largest).at(-1) ?? 0) >= 1000 ? 48 : 28;

  if (points.length === 0) return <p className="helper py-4 text-center">{empty}</p>;

  return (
    // min-h + flex-1: alone it is 224px; inside a Card stretched by the grid, it fills the card.
    <div className={`flex min-h-56 w-full min-w-0 flex-1 flex-col gap-2 max-[949px]:min-h-48 ${onPointClick ? "cursor-pointer" : ""}`} data-filter-source={onPointClick ? "" : undefined}>
      {withComparison && (
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-2xs text-fg-3">
          <span className="flex items-center gap-1.5">
            <span aria-hidden className="h-0.5 w-3 rounded-full bg-[color:var(--accent-color)]" />
            {seriesName}
          </span>
          <span className="flex items-center gap-1.5">
            <span aria-hidden className="w-3 border-t-2 border-dashed border-[color:var(--fg-3)]" />
            {comparison!.name}
          </span>
        </div>
      )}
      {stacked && (
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          {layers!.map((s) => (
            <span key={s.key} className="flex items-center gap-1.5 text-2xs text-fg-3">
              <span aria-hidden className="h-2 w-2 rounded-full" style={{ background: s.color }} />
              {s.name}
            </span>
          ))}
        </div>
      )}
      <div className="min-h-0 w-full flex-1" data-filter-cross={onPointClick ? "" : undefined}>
      <ResponsiveContainer>
        <RechartsAreaChart
          data={data}
          margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
          onClick={(state, event) => {
            const p = state?.activePayload?.[0]?.payload as AreaChartPoint | undefined;
            if (onPointClick && p) onPointClick(p, (event ?? {}) as ChartClickEvent);
          }}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--accent-color)" stopOpacity={0.3} />
              <stop offset="1" stopColor="var(--accent-color)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="var(--line-1)" />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            minTickGap={20}
            interval="preserveStartEnd"
            tick={AXIS}
          />
          <YAxis
            allowDecimals={false}
            tickLine={false}
            axisLine={false}
            width={axisWidth}
            tick={AXIS}
            tickFormatter={formatAxis ?? abbreviateAxis}
          />
          <RechartsTooltip
            cursor={{ stroke: "var(--line-2)" }}
            content={
              <Tip
                seriesName={seriesName}
                formatValue={formatValue}
                layers={layers}
                average={average}
                vsAverageLabel={vsAverageLabel}
                comparison={withComparison ? comparison : undefined}
              />
            }
          />
          {average > 0 && (
            <ReferenceLine
              y={average}
              stroke="var(--fg-3)"
              strokeDasharray="4 4"
              label={{ value: averageLabel, position: "insideTopRight", fill: "var(--fg-3)", fontSize: 10, fontFamily: "var(--font-mono)" }}
            />
          )}
          {stacked &&
            layers!.map((s) => (
              <Area
                key={s.key}
                type="monotone"
                dataKey={(p: AreaChartPoint) => p.values?.[s.key] ?? 0}
                name={s.name}
                stackId="stacked"
                stroke={s.color}
                strokeWidth={2}
                fill={s.color}
                fillOpacity={0.18}
                isAnimationActive={animate}
                {...CHART_ANIMATION}
                dot={false}
                activeDot={{ r: 4, fill: s.color, stroke: "var(--surface-2)", strokeWidth: 2 }}
              />
            ))}
          {withComparison && (
            <Area
              type="monotone"
              dataKey="previous"
              name={comparison!.name}
              stroke="var(--fg-3)"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              fill="none"
              isAnimationActive={animate}
              {...CHART_ANIMATION}
              dot={false}
              activeDot={{ r: 3, fill: "var(--fg-3)", stroke: "var(--surface-2)", strokeWidth: 2 }}
            />
          )}
          {!stacked && (
          <Area
            type="monotone"
            dataKey="value"
            name={seriesName}
            stroke="var(--accent-color)"
            strokeWidth={2}
            fill={`url(#${gradientId})`}
            isAnimationActive={animate}
            {...CHART_ANIMATION}
            dot={
              hasSelection
                ? (props: { cx?: number; cy?: number; payload?: AreaChartPoint; index?: number }) => {
                    const sel = !!props.payload && selected.includes(keyOf(props.payload));
                    return (
                      <circle
                        key={props.index}
                        cx={props.cx}
                        cy={props.cy}
                        r={sel ? 5 : 2.5}
                        fill={sel ? "var(--accent-color)" : "var(--fg-4)"}
                        stroke={sel ? "var(--surface-2)" : "none"}
                        strokeWidth={sel ? 2 : 0}
                      />
                    );
                  }
                : false
            }
            activeDot={{ r: 4, fill: "var(--accent-color)", stroke: "var(--surface-2)", strokeWidth: 2 }}
          />
          )}
        </RechartsAreaChart>
      </ResponsiveContainer>
      </div>
    </div>
  );
}
