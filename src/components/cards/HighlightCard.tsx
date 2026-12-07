import { useId } from "react";
import { Card } from "./Card";
import { Tooltip } from "@/components/tooltip/Tooltip";

export type HighlightCardProps = {
  title: string;
  person: {
    name: string;
    /** Photo URL; without it the initials are shown. */
    photo?: string | null;
    /** DATA color of the ring around the photo (e.g. "var(--series-1)"). Defaults to the accent. */
    ringColor?: string;
    /** Rank badge (1 = first). */
    rank: number;
    /** Main value, already formatted (e.g. "$48,210"). */
    value: string;
    /** Bottom line (e.g. "38 sales"). */
    detail: string;
  } | null;
  /** Message shown when `person` is null. */
  empty?: string;
};

// The photo is a circle of fixed size.
const RADIUS = 26.5;

const initials = (name: string) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("");

// Top performer card: Card + circular photo with a colored ring + rank badge.
// Everything in one SVG (photo clipped to the circle) with no inline CSS.
export function HighlightCard({ title, person, empty = "Sem resultados neste período." }: HighlightCardProps) {
  const clipId = `highlight-${useId().replace(/:/g, "")}`;

  if (!person) {
    return (
      <Card title={title} className="items-center">
        <p className="helper w-full py-6 text-center">{empty}</p>
      </Card>
    );
  }

  const cy = 50;
  const r = RADIUS;

  return (
    <Card title={title} className="items-center">
      <div className="relative w-40">
        <svg viewBox="15 20 70 60" role="img" aria-label={person.name} className="block w-full">
          <defs>
            <clipPath id={clipId}>
              <circle cx="50" cy={cy} r={r} />
            </clipPath>
          </defs>
          <circle cx="50" cy={cy} r={r} fill="var(--surface-3)" />
          <text
            x="50"
            y={cy}
            textAnchor="middle"
            dominantBaseline="central"
            fill="var(--fg-1)"
            fontFamily="var(--font-display)"
            fontWeight="600"
            fontSize={r * 0.62}
          >
            {initials(person.name)}
          </text>
          {person.photo && (
            <image href={person.photo} x={50 - r} y={cy - r} width={r * 2} height={r * 2} preserveAspectRatio="xMidYMid slice" clipPath={`url(#${clipId})`} />
          )}
          <circle cx="50" cy={cy} r={r + 2.5} fill="none" stroke={person.ringColor ?? "var(--accent-color)"} strokeWidth="2" />
        </svg>
        {/* Badge on the top corner of the ring. */}
        <span className="mono absolute left-[62%] top-[8%] grid h-7 min-w-7 place-items-center rounded-full bg-acento px-1 text-xs font-bold text-acento-sobre shadow-md">
          #{person.rank}
        </span>
      </div>
      <div className="flex w-full min-w-0 flex-col items-center gap-0.5 text-center">
        <Tooltip text={person.name}>
          <span className="w-full truncate text-sm font-semibold text-fg-1">{person.name}</span>
        </Tooltip>
        <span className="mono text-base font-semibold text-fg-1">{person.value}</span>
        <span className="text-xs text-fg-3">{person.detail}</span>
      </div>
    </Card>
  );
}
