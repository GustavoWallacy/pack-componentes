import { useId, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Tooltip } from "@/components/tooltip/Tooltip";

type Tone = "accent" | "green" | "red";

type Unit = "%" | "pp" | "positions";

export type KpiCardProps = {
  label: string;
  /** Label on mobile (<950px), when the full one does not fit next to the change (e.g. "Attend."). */
  shortLabel?: string;
  /** Already formatted (e.g. "$18,420", "38.2%", "3rd"). */
  value: string;
  /** Small complement next to the number (e.g. "of 24"). */
  suffix?: string;
  /**
   * Change against the comparison base; null = no base. "positions": how many
   * positions went up (positive) or down (negative) in a ranking.
   */
  change?: { value: number; unit: Unit } | null;
  /** Series of the mini chart (one point per day). Without a series, no chart. */
  series?: number[];
  /** One short line under the number (e.g. "$1,240 left to reach 2nd"). */
  detail?: ReactNode;
  tone?: Tone;
  /** Metric where GOING UP is bad (e.g. refunds): the arrow follows the number, the color inverts. */
  lowerIsBetter?: boolean;
  /** Icon next to the name, in the `tone` color. */
  icon?: LucideIcon;
};

const ICON: Record<Tone, string> = {
  accent: "text-acento-texto",
  green: "text-up",
  red: "text-down",
};
const LINE: Record<Tone, string> = {
  accent: "stroke-acento",
  green: "stroke-up",
  red: "stroke-down",
};
const COLOR: Record<Tone, string> = {
  accent: "var(--accent-color)",
  green: "var(--semantic-up)",
  red: "var(--semantic-down)",
};

const fmt = new Intl.NumberFormat("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function Change({ value, unit, lowerIsBetter }: { value: number; unit: Unit; lowerIsBetter?: boolean }) {
  if (unit === "positions") {
    const n = Math.round(value);
    const text = n === 0 ? "same position as yesterday" : `${n > 0 ? "moved up" : "moved down"} ${Math.abs(n)} ${Math.abs(n) === 1 ? "position" : "positions"} since yesterday`;
    return (
      <Tooltip text={text}>
        <span
          aria-label={text}
          className={`mono shrink-0 whitespace-nowrap text-xs ${n === 0 ? "text-fg-3" : n > 0 ? "text-up" : "text-down"}`}
        >
          {/* Short ("▲ 2") so the label fits on mobile; the full text goes in the tooltip/aria-label. */}
          {n === 0 ? "=" : `${n > 0 ? "▲" : "▼"} ${Math.abs(n)}`}
        </span>
      </Tooltip>
    );
  }
  if (Math.abs(value) < 0.05) return <span className="mono shrink-0 whitespace-nowrap text-xs text-fg-3">0.0{unit}</span>;
  const rising = value > 0;
  const good = lowerIsBetter ? !rising : rising;
  return (
    <span className={`mono shrink-0 whitespace-nowrap text-xs ${good ? "text-up" : "text-down"}`}>
      {rising ? "▲ +" : "▼ −"}
      {fmt.format(Math.abs(value))}
      {unit}
    </span>
  );
}

// KPI card: strong glass, mono label, change in the corner, number in mono and
// a mini line chart beside it. The line is ALWAYS beside the number, never
// below (the card does not grow in height); with no room beside it, the line
// disappears. `suffix` and `detail` ("3rd" + "of 24" and, below, how much is
// missing to move up) are the only parts that can grow the card.
// Long number on mobile: the two-column card has ~135px usable at 390px, so
// the font drops one step (10+ characters) or two (12+).
const mobileSize = (value: string) =>
  value.length >= 12 ? "max-[949px]:text-xl" : value.length >= 10 ? "max-[949px]:text-2xl" : "";

export function KpiCard({ label, shortLabel, value, suffix, change, series, detail, tone = "accent", lowerIsBetter, icon: Icon }: KpiCardProps) {
  const gradientId = `kpi-${useId().replace(/:/g, "")}`;

  let points = "";
  if (series && series.length > 1) {
    const max = Math.max(...series);
    const min = Math.min(...series);
    const range = max - min || 1;
    points = series
      .map((v, i) => `${((i / (series.length - 1)) * 100).toFixed(1)},${(32 - ((v - min) / range) * 28).toFixed(1)}`)
      .join(" ");
  }

  return (
    <div className="flex min-w-0 flex-col gap-3 rounded-md border border-[color:var(--glass-border)] bg-glass-strong p-card shadow-glass [backdrop-filter:var(--glass-blur)]">
      <div className="flex items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-1.5">
          {Icon && <Icon aria-hidden className={`h-3.5 w-3.5 shrink-0 ${ICON[tone]}`} strokeWidth={1.5} />}
          <Tooltip text={label}>
            <span className="label-micro min-w-0 truncate">
              {shortLabel ? (
                <>
                  <span className="max-[949px]:hidden">{label}</span>
                  <span className="min-[950px]:hidden">{shortLabel}</span>
                </>
              ) : (
                label
              )}
            </span>
          </Tooltip>
        </span>
        {change && <Change {...change} lowerIsBetter={lowerIsBetter} />}
      </div>
      {/* No flex-wrap: the line never drops below the number. */}
      <div className="flex items-end justify-between gap-3">
        <span className="flex shrink-0 items-baseline gap-1.5">
          <span className={`kpi-num text-fg-1 ${mobileSize(value)}`}>{value}</span>
          {suffix && <span className="text-sm text-fg-3">{suffix}</span>}
        </span>
        {/* The space left beside the number; under 3rem (long number in a narrow card) the line disappears instead of overflowing. */}
        {points && (
          <div className="h-8 min-w-0 flex-1 [container-type:inline-size]">
            <svg viewBox="0 0 100 34" preserveAspectRatio="none" aria-hidden className="h-8 w-full [@container(max-width:3rem)]:hidden">
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={COLOR[tone]} stopOpacity={0.3} />
                  <stop offset="1" stopColor={COLOR[tone]} stopOpacity={0} />
                </linearGradient>
              </defs>
              <polygon points={`${points} 100,34 0,34`} fill={`url(#${gradientId})`} />
              <polyline
                points={points}
                fill="none"
                strokeWidth={1.6}
                vectorEffect="non-scaling-stroke"
                strokeLinejoin="round"
                strokeLinecap="round"
                className={LINE[tone]}
              />
            </svg>
          </div>
        )}
      </div>
      {detail && <span className="-mt-2 truncate text-xs text-fg-2">{detail}</span>}
    </div>
  );
}
