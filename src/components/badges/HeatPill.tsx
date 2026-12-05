import type { ReactNode } from "react";

export type HeatBand = "excellent" | "good" | "warning" | "low";

const COLOR: Record<HeatBand, string> = {
  excellent: "bg-up-soft text-up",
  good: "bg-blue-soft text-series-5",
  warning: "bg-[color-mix(in_srgb,var(--semantic-warn)_12%,transparent)] text-warn",
  low: "bg-down-soft text-down",
};

export type HeatPillProps = { band: HeatBand; children: ReactNode };

/**
 * Heat pill for ranking tables (conversion rate, score...). Your own rule
 * decides the band (e.g. >= 30% excellent, >= 15% good...); the pill only paints it.
 */
export function HeatPill({ band, children }: HeatPillProps) {
  return (
    <span className={`mono inline-flex items-center rounded-full px-2 text-2xs font-semibold leading-5 ${COLOR[band]}`}>
      {children}
    </span>
  );
}
