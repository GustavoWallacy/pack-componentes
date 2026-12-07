import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { OTHERS_KEY, MAX_BAR_PARTS, groupOthers } from "./groupOthers";
import { ChartTooltipBox } from "./ChartTooltipBox";
import { Tooltip } from "@/components/tooltip/Tooltip";
import { abbreviateAxis, comparisonPath, yAxisTicks, xAxisLabels } from "./chartAxis";
import type { ChartClickEvent } from "./AreaChart";

export type BarChartBar = {
  key: string;
  label: string;
  value: number;
  /** DATA color of this bar (e.g. a category color); wins over `color`. */
  fill?: string;
};

export type BarChartColor = "accent" | "blue" | "green" | "red";

// Bar color: closed key -> literal class (the build cannot see assembled classes).
const COLOR: Record<BarChartColor, string> = {
  accent: "[--bar-chart-color:var(--accent-color)]",
  blue: "[--bar-chart-color:var(--series-1)]",
  green: "[--bar-chart-color:var(--semantic-up)]",
  red: "[--bar-chart-color:var(--semantic-down)]",
};

export type BarChartProps = {
  bars: BarChartBar[];
  /** Series name: tooltip line and the name for screen readers. */
  label: string;
  orientation?: "horizontal" | "vertical";
  color?: BarChartColor;
  /** Writes the value at the tip of each bar. */
  showValues?: boolean;
  format?: (value: number) => string;
  /** Y axis ticks (vertical); defaults to abbreviated ("80 mil") when the scale passes one thousand, otherwise `format`. */
  formatAxis?: (value: number) => string;
  /** Bar selected at the start (keyboard and screen reader); default: the first. */
  initialIndex?: number;
  /**
   * Vertical only: previous period, one value per bar. Drawn as ONE continuous
   * gray line connecting each day's value at the center of that day's bar,
   * with a legend on top and its own line in the tooltip.
   */
  comparison?: { label: string; values: number[] };
  /** Click on the bar (or Enter/Space on the focused one): cross-filter. */
  onBarClick?: (bar: BarChartBar, event: ChartClickEvent) => void;
  /** Chosen keys: the other bars fade (outside hover). */
  selected?: string[];
  /** Label of the grouped "Others" bar. */
  othersLabel?: string;
  /** Message when there are no bars. */
  empty?: string;
};

const WIDTH = 600;
const HEIGHT = 200;
const ROW = 32;
const VALUE_ROOM = { vertical: 20, horizontal: 40 };
const SLIDE = "cubic-bezier(0.22, 0.9, 0.3, 1)";
/** Gap between the cursor and the tooltip (px). */
const CURSOR_GAP = 14;
/** Minimum distance between the tooltip and the screen edge (px). */
const MARGIN = 8;
const GROW = "cubic-bezier(0.22, 1, 0.36, 1)";
const integer = new Intl.NumberFormat("pt-BR");

const r2 = (v: number) => Math.round(v * 100) / 100;

/** Rectangle with the two corners at the tip (`end`) rounded. */
function barPath(x: number, y: number, w: number, h: number, radius: number, end: "top" | "right") {
  if (w <= 0 || h <= 0) return "";
  const r = Math.max(0, Math.min(radius, end === "top" ? w / 2 : h / 2, end === "top" ? h : w));
  const arc = (px: number, py: number) => `A${r2(r)} ${r2(r)} 0 0 1 ${r2(px)} ${r2(py)}`;
  if (end === "top") {
    return `M${r2(x)} ${r2(y + h)} L${r2(x)} ${r2(y + r)} ${arc(x + r, y)} L${r2(x + w - r)} ${r2(y)} ${arc(x + w, y + r)} L${r2(x + w)} ${r2(y + h)} Z`;
  }
  return `M${r2(x)} ${r2(y)} L${r2(x + w - r)} ${r2(y)} ${arc(x + w, y + r)} L${r2(x + w)} ${r2(y + h - r)} ${arc(x + w - r, y + h)} L${r2(x)} ${r2(y + h)} Z`;
}

/**
 * Entry of the bars: "armed" until the chart shows on screen, then "playing"
 * (they grow one after another). With "reduce motion", "idle" (already full).
 * The observer lives in an effect (not in the ref): StrictMode unmounts and
 * remounts effects, and an observer created in the ref stayed off forever.
 */
function useEntry(node: HTMLElement | null) {
  const [phase, setPhase] = useState<"armed" | "playing" | "idle">(() =>
    typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "idle" : "armed",
  );
  useEffect(() => {
    if (!node || phase !== "armed") return;
    if (typeof IntersectionObserver === "undefined") {
      setPhase("idle");
      return;
    }
    const observer = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) {
        setPhase("playing");
        observer.disconnect();
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [node, phase]);
  return phase;
}

// Bars of one series, in a single SVG sized to its container, with no chart
// library. Hovering highlights the bar, dims the others and shows the tooltip;
// by keyboard it is a slider (arrows, Home/End) and a screen reader hears the
// label and value of each bar. Colors come from tokens (accent by default),
// text in fg-2/fg-3, numbers in mono. Horizontal: a long label is cut with
// "..." at 112px (the full name is in the tooltip). Vertical: fills the height
// the card has (minimum 224px; 192px on mobile) and has a Y axis with grid
// lines like AreaChart; horizontal has no Y axis (just each bar's label).
// Per-bar data color (`fill`), click and selection for cross-filter: the
// unchosen bars fade. The `style`s that remain are geometry computed from the
// data (% position, entry scale, per-bar delay): there is no Tailwind class
// for a value that changes.
export function BarChart({
  bars: received,
  label,
  orientation = "horizontal",
  color = "accent",
  showValues = true,
  format = (v) => integer.format(v),
  formatAxis,
  initialIndex = 0,
  comparison,
  onBarClick,
  selected = [],
  othersLabel = "Outros",
  empty = "Sem dados para este período.",
}: BarChartProps) {
  const vertical = orientation === "vertical";
  const hasSelection = selected.length > 0;
  // Horizontal: at most 8 parts, the 7 largest + "Others". Vertical is one day per bar: no grouping.
  const bars = useMemo(
    () => (vertical ? received : groupOthers(received, MAX_BAR_PARTS, (value): BarChartBar => ({ key: OTHERS_KEY, label: othersLabel, value }))),
    [received, vertical, othersLabel],
  );
  const [plot, setPlot] = useState<HTMLDivElement | null>(null);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  const [active, setActive] = useState(initialIndex);
  const [engaged, setEngaged] = useState(false);
  // Mouse/touch position inside the plot (px): the tooltip follows it. `null`
  // = keyboard navigation, where the tooltip anchors to the active bar.
  const [pointer, setPointer] = useState<{ x: number; y: number; w: number } | null>(null);
  const phase = useEntry(plot);
  // Real width of the tooltip box (px), to keep it inside the screen.
  const tipBox = useRef<HTMLDivElement>(null);
  const [tipWidth, setTipWidth] = useState(224);
  useLayoutEffect(() => {
    const w = tipBox.current?.offsetWidth;
    if (w && Math.abs(w - tipWidth) > 0.5) setTipWidth(w);
  });
  // The tooltip glides only between bars by keyboard. With the pointer (and on
  // appearing or switching mode) it jumps: a glide while the side of the box
  // changes would cross the screen for a moment, which on a phone widens the page.
  const glide = useRef({ engaged: false, mouse: false });
  const glides = glide.current.engaged && engaged && !pointer && !glide.current.mouse;
  useLayoutEffect(() => {
    glide.current = { engaged, mouse: pointer !== null };
  });

  useEffect(() => {
    if (!plot || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([e]) => {
      const box = e?.contentRect;
      if (box?.width && box.height) setSize({ width: box.width, height: box.height });
    });
    ro.observe(plot);
    return () => ro.disconnect();
  }, [plot]);

  const width = size?.width ?? WIDTH;
  const height = size?.height ?? (vertical ? HEIGHT : ROW * Math.max(1, bars.length));

  // Real font of the X axis (changes with the theme), to measure labels on a canvas.
  const xAxis = useRef<HTMLDivElement>(null);
  const [axisFont, setAxisFont] = useState<string | null>(null);
  useLayoutEffect(() => {
    if (!xAxis.current) return;
    const cs = getComputedStyle(xAxis.current);
    setAxisFont(`${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`);
  }, [vertical, width]);
  const measure = useMemo(() => {
    const ctx = axisFont ? document.createElement("canvas").getContext("2d") : null;
    if (ctx && axisFont) ctx.font = axisFont;
    return (text: string) => (ctx ? ctx.measureText(text).width : text.length * 6.5);
  }, [axisFont]);

  const previous = vertical && comparison ? bars.map((_, i) => comparison.values[i] ?? 0) : null;
  const maxValue = Math.max(0, ...bars.map((b) => b.value), ...(previous ?? []));
  // Vertical: Y axis with grid lines, like AreaChart; the scale goes up to the last tick.
  const yTicks = useMemo(() => (vertical ? yAxisTicks(maxValue) : []), [vertical, maxValue]);
  // A scale past one thousand: the axis abbreviates ("80 mil"). Below that the
  // consumer's `format` applies, which keeps the unit ("20%", "$500").
  const axisText = formatAxis ?? ((yTicks[yTicks.length - 1] ?? 0) >= 1000 ? abbreviateAxis : format);
  // Horizontal: the value written at the tip must fit ("$3,460" does not fit in 40px): ~7px per character in text-2xs mono.
  const longest = Math.max(0, ...bars.map((b) => format(b.value).length));
  const room = showValues
    ? vertical
      ? VALUE_ROOM.vertical
      : Math.max(VALUE_ROOM.horizontal, longest * 7 + 10)
    : vertical
      ? 8
      : 0;
  const length = (vertical ? height : width) - room;
  const yOfTick = (m: number) => height - (m / (yTicks[yTicks.length - 1] || 1)) * length;

  const geometry = useMemo(() => {
    if (bars.length === 0) return [];
    const max = vertical ? yTicks[yTicks.length - 1] || 1 : maxValue || 1;
    const band = (vertical ? width : height) / bars.length;
    const thickness = band * (vertical ? 0.7 : 0.62);
    return bars.map((b, i) => {
      const start = i * band + (band - thickness) / 2;
      const barSize = (Math.max(0, b.value) / max) * length;
      const tip = vertical ? height - barSize : barSize;
      return {
        ...b,
        center: start + thickness / 2,
        tip,
        thickness,
        d: vertical
          ? barPath(start, tip, thickness, barSize, 4, "top")
          : barPath(0, start, barSize, thickness, 4, "right"),
      };
    });
  }, [bars, vertical, width, height, length, yTicks, maxValue]);

  // Vertical X axis labels, measured in the axis font: one line, two, cut with
  // "..." or one every `step` (xAxisLabels): never overlapping.
  const xLabels = useMemo(
    () => (vertical && geometry.length > 0 ? xAxisLabels(geometry.map((b) => b.label), width / geometry.length, measure) : []),
    [vertical, geometry, width, measure],
  );
  const twoLineX = xLabels.some((r) => r !== null && r.length > 1);

  if (geometry.length === 0) return <p className="helper py-4 text-center">{empty}</p>;

  const index = Math.min(Math.max(active, 0), geometry.length - 1);
  const current = geometry[index];
  const previousLine = previous ? comparisonPath(geometry.map((b, i) => ({ x: b.center, y: yOfTick(previous[i]) }))) : null;
  const select = (next: number) => setActive(Math.min(Math.max(next, 0), geometry.length - 1));

  const onPoint = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const across = vertical ? box.width : box.height;
    if (across === 0) return;
    const offset = vertical ? e.clientX - box.left : e.clientY - box.top;
    setPointer({ x: e.clientX - box.left, y: e.clientY - box.top, w: box.width });
    setEngaged(true);
    select(Math.floor((offset / across) * geometry.length));
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (onBarClick && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onBarClick(current, e);
      return;
    }
    const back = vertical ? ["ArrowLeft", "ArrowDown"] : ["ArrowLeft", "ArrowUp"];
    const forward = vertical ? ["ArrowRight", "ArrowUp"] : ["ArrowRight", "ArrowDown"];
    const next = back.includes(e.key)
      ? index - 1
      : forward.includes(e.key)
        ? index + 1
        : e.key === "Home"
          ? 0
          : e.key === "End"
            ? geometry.length - 1
            : undefined;
    if (next === undefined) return;
    e.preventDefault();
    setPointer(null);
    setEngaged(true);
    select(next);
  };

  // Tooltip position. With the mouse it follows the cursor (a small gap to the
  // side, flipping on the right half so it never leaves the chart). With the
  // keyboard it anchors to the tip of the active bar and slides between bars.
  const tipX = vertical ? current.center : current.tip;
  const tipY = vertical ? current.tip : current.center;
  const flips = pointer ? pointer.x > pointer.w / 2 : tipX > width / 2;
  const refX = pointer ? pointer.x : tipX;
  const gap = pointer ? CURSOR_GAP : (vertical ? current.thickness / 2 : 0) + 8;
  const anchor = pointer
    ? `${r2(pointer.x)}px, ${r2(pointer.y)}px`
    : `${r2((refX / width) * 100)}cqw, ${vertical ? `${r2((tipY / width) * 100)}cqw` : `${r2(tipY)}px`}`;
  // Side of the tooltip, in screen px: the preferred side (`flips`) unless the
  // box would leave the screen (narrow phone), then the other side; last resort
  // is clamping it to the screen edge.
  const screen = typeof window === "undefined" ? 1024 : window.innerWidth;
  const refScreen = (plot?.getBoundingClientRect().left ?? 0) + refX;
  const clampX = (x: number) => Math.min(Math.max(x, MARGIN), screen - MARGIN - tipWidth);
  const rightX = refScreen + gap;
  const leftX = refScreen - gap - tipWidth;
  const fitsRight = rightX + tipWidth <= screen - MARGIN;
  const fitsLeft = leftX >= MARGIN;
  const tipLeft = (flips ? (fitsLeft ? leftX : fitsRight ? rightX : clampX(leftX)) : fitsRight ? rightX : fitsLeft ? leftX : clampX(rightX)) - refScreen;
  const stagger = Math.min(60, 480 / geometry.length);

  return (
    <div
      data-filter-source={onBarClick ? "" : undefined}
      className={`w-full select-none ${COLOR[color]} ${
        vertical
          ? `grid min-h-56 flex-1 grid-cols-[auto_minmax(0,1fr)] gap-x-2 max-[949px]:min-h-48 ${
              previous ? "grid-rows-[auto_minmax(0,1fr)_auto]" : "grid-rows-[minmax(0,1fr)_auto]"
            }`
          : "grid grid-cols-[minmax(0,auto)_minmax(0,1fr)] gap-x-3"
      }`}
    >
      {/* Previous-period legend (only with a comparison), like AreaChart's. */}
      {previous && (
        <div className="col-span-2 mb-2 flex flex-wrap gap-x-3 gap-y-1 text-2xs text-fg-3">
          <span className="flex items-center gap-1.5">
            <span aria-hidden className="h-2 w-2 rounded-sm bg-[color:var(--bar-chart-color)]" />
            {label}
          </span>
          <span className="flex items-center gap-1.5">
            <span aria-hidden className="h-0.5 w-3 rounded-full bg-[color:var(--fg-2)]" />
            {comparison!.label}
          </span>
        </div>
      )}
      {/* Vertical Y axis: the largest tick, invisible, sets the column width; ticks sit at the grid line height. */}
      {vertical && (
        <div aria-hidden className="mono relative text-right text-2xs leading-none text-fg-3">
          <span className="invisible block">{axisText(yTicks[yTicks.length - 1] ?? 0)}</span>
          {yTicks.map((m) => (
            <span key={m} className="absolute right-0 -translate-y-1/2" style={{ top: `${(yOfTick(m) / height) * 100}%` }}>
              {axisText(m)}
            </span>
          ))}
        </div>
      )}

      {/* One 32px row (h-8 = ROW) per bar, aligned with the plot. */}
      {!vertical && (
        <div aria-hidden className="flex min-w-0 max-w-28 flex-col">
          {geometry.map((b) => (
            <span key={b.key} className="flex h-8 items-center justify-end text-xs text-fg-2">
              <Tooltip text={b.label} side="left">
                <span className="truncate">{b.label}</span>
              </Tooltip>
            </span>
          ))}
        </div>
      )}

      <div
        ref={setPlot}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={1}
        aria-valuemax={geometry.length}
        aria-valuenow={index + 1}
        aria-valuetext={`${current.label}: ${format(current.value)}`}
        aria-orientation={vertical ? "horizontal" : "vertical"}
        className={`relative w-full rounded outline-none [container-type:inline-size] focus-visible:shadow-focus ${
          vertical ? "min-h-0 touch-pan-y" : "touch-pan-x"
        } ${onBarClick ? "cursor-pointer" : ""}`}
        style={vertical ? undefined : { height: ROW * geometry.length }}
        onClick={onBarClick ? (e) => onBarClick(current, e) : undefined}
        data-filter-cross={onBarClick ? "" : undefined}
        onPointerMove={onPoint}
        onPointerDown={onPoint}
        onPointerLeave={(e) => {
          // A finger lifting also fires "leave": the tooltip stays until the user taps elsewhere (blur).
          if (e.pointerType === "touch") return;
          setEngaged(false);
          setPointer(null);
        }}
        onFocus={() => setEngaged(true)}
        onBlur={() => setEngaged(false)}
        onKeyDown={onKey}
      >
        <svg
          aria-hidden
          viewBox={`0 0 ${r2(width)} ${r2(height)}`}
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          {/* Grid (and the baseline of the horizontal one) FIRST: in SVG what comes first sits behind, so the bars
              pass over the lines. */}
          {vertical ? (
            yTicks.map((m) => (
              <line
                key={m}
                x1={0}
                x2={r2(width)}
                y1={r2(yOfTick(m))}
                y2={r2(yOfTick(m))}
                stroke="var(--line-1)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            ))
          ) : (
            <line x1={0} x2={0} y1={0} y2={r2(height)} stroke="var(--line-1)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          )}
          {geometry.map((b, i) => (
            <path
              key={b.key}
              d={b.d}
              fill={b.fill ?? "var(--bar-chart-color)"}
              className={`transition-opacity motion-reduce:!transition-none ${
                engaged ? (i !== index ? "opacity-40" : "") : hasSelection && !selected.includes(b.key) ? "opacity-30" : ""
              }`}
              style={{
                transformBox: "view-box",
                transformOrigin: vertical ? `0 ${r2(height)}px` : "0 0",
                transform: phase === "armed" ? (vertical ? "scale(1, 0)" : "scale(0, 1)") : undefined,
                transition:
                  phase === "playing" ? `transform 600ms ${GROW} ${r2(i * stagger)}ms, opacity 150ms ease` : undefined,
              }}
            />
          ))}
          {/* Previous period: a continuous line from day to day (outline in the card color underneath, to stand out
              over the bar); appears after the bars grow. On the pointed day, a dot, like AreaChart. */}
          {previous && previousLine && (
            <g
              className={`transition-opacity motion-reduce:!opacity-100 motion-reduce:!transition-none ${
                phase === "armed" ? "opacity-0" : phase === "playing" ? "[transition-delay:400ms] duration-300" : ""
              }`}
            >
              <path
                d={previousLine}
                fill="none"
                stroke="var(--fg-1)"
                strokeOpacity="0.85"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              {(engaged || geometry.length === 1) && (
                <circle
                  cx={r2(current.center)}
                  cy={r2(yOfTick(previous[index]))}
                  r="3.5"
                  fill="var(--fg-2)"
                  stroke="var(--surface-2)"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />
              )}
            </g>
          )}
        </svg>

        {showValues &&
          geometry.map((b, i) => (
            <span
              key={b.key}
              aria-hidden
              className={`mono pointer-events-none absolute whitespace-nowrap text-2xs leading-none text-fg-2 transition-opacity motion-reduce:!opacity-100 motion-reduce:!transition-none ${
                phase === "armed" ? "opacity-0" : ""
              }`}
              style={{
                left: `${((vertical ? b.center : b.tip) / width) * 100}%`,
                top: `${((vertical ? b.tip : b.center) / height) * 100}%`,
                transform: vertical ? "translate(-50%, calc(-100% - 4px))" : "translate(6px, -50%)",
                transitionDuration: phase === "playing" ? "300ms" : undefined,
                transitionDelay: phase === "playing" ? `${r2(400 + i * stagger)}ms` : undefined,
              }}
            >
              {format(b.value)}
            </span>
          ))}

        <div
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-10 h-0 w-0 motion-reduce:!transition-none"
          // Following the mouse: no glide (it jumps, no lag). Keyboard: slide between bars.
          style={{ transform: `translate3d(${anchor}, 0)`, transition: glides ? `transform ${pointer ? 60 : 220}ms ${SLIDE}` : "none" }}
        >
          {/* Content = the pack's chart tooltip; the position (sliding between bars) belongs to this chart. */}
          <div
            ref={tipBox}
            style={{ left: r2(tipLeft) }}
            className={`absolute top-0 w-max max-w-64 -translate-y-1/2 transition-opacity motion-reduce:transition-none ${
              engaged ? "opacity-100" : "opacity-0"
            }`}
          >
            <ChartTooltipBox
              title={current.label}
              lines={[
                { label, value: format(current.value), color: current.fill ?? "var(--bar-chart-color)" },
                ...(previous ? [{ label: comparison!.label, value: format(previous[index]), color: "var(--fg-3)" }] : []),
              ]}
            />
          </div>
        </div>
      </div>

      {vertical && (
        <div ref={xAxis} aria-hidden className={`mono relative col-start-2 mt-2 text-2xs leading-none text-fg-3 ${twoLineX ? "h-8" : "h-5"}`}>
          {geometry.map((b, i) => {
            const lines = xLabels[i];
            return lines && (
              <span
                key={b.key}
                className="absolute top-0 flex -translate-x-1/2 flex-col items-center gap-1 whitespace-nowrap"
                style={{ left: `${(b.center / width) * 100}%` }}
              >
                {lines.map((l) => <span key={l}>{l}</span>)}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}
