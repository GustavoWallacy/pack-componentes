import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";

/** One calendar day. `date` in ISO "yyyy-MM-dd"; `value` sets the color. */
export type HeatmapDay = {
  date: string;
  value: number;
  /** Text of the day line (e.g. "3 completed, 1 created"); default = value + unit. */
  detail?: string;
};

/** Extra number in the summary, coming from the screen (e.g. { label: "Created", value: "96" }). */
export type HeatmapSummaryItem = { label: string; value: string };

export type CalendarHeatmapLabels = {
  activeDays: string;
  longestStreak: string;
  currentStreak: string;
  bestDay: string;
  averagePerActiveDay: string;
  less: string;
  more: string;
  day: string;
  days: string;
  /** Receives (weeks, shownDays, totalDays). */
  cutNotice: (weeks: number, shown: number, total: number) => string;
};

export type CalendarHeatmapProps = {
  days: HeatmapDay[];
  /** Last day shown (ISO); the calendar ends on it. */
  until: string;
  /** How many days up to `until` (default 182, about 6 months). */
  count?: number;
  /** Unit of the value, singular and plural (e.g. ["task", "tasks"]). */
  unit: [string, string];
  /** Group name for screen readers (e.g. "Tasks completed per day"). */
  label: string;
  /** Numbers from the screen that go in the 2nd line of the summary (up to 2 fit without wrapping). */
  extras?: HeatmapSummaryItem[];
  /** BCP 47 locale for weekday and month names. */
  locale?: string;
  /** Text overrides. */
  labels?: Partial<CalendarHeatmapLabels>;
};

type Cell = { date: string; value: number; detail?: string; weekday: number; week: number };

const DEFAULT_LABELS: CalendarHeatmapLabels = {
  activeDays: "Dias ativos",
  longestStreak: "Maior sequência",
  currentStreak: "Sequência atual",
  bestDay: "Melhor dia",
  averagePerActiveDay: "Média por dia ativo",
  less: "Menos",
  more: "Mais",
  day: "dia",
  days: "dias",
  cutNotice: (weeks, shown, total) => `Mostrando as últimas ${weeks} semanas (${shown} de ${total} dias); os números acima valem para elas.`,
};

// Steps of the theme accent color (literal classes: the build cannot see assembled classes).
const LEVEL = [
  "bg-[color:var(--line-1)]",
  "bg-[color-mix(in_srgb,var(--accent-color)_30%,transparent)]",
  "bg-[color-mix(in_srgb,var(--accent-color)_50%,transparent)]",
  "bg-[color-mix(in_srgb,var(--accent-color)_75%,transparent)]",
  "bg-acento",
];
const WEEKDAY_COLUMN = 26; // width of the "Mon/Wed/Fri" column
const MONTH_ROW = 16; // height of the months row (text + space)
const GAP = 3;
const SIZE_MAX = 28;
const SIZE_MIN = 9;

// ISO -> local Date (never new Date("yyyy-MM-dd"), which is midnight UTC).
const toDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const toIso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const oneDecimal = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });

function build(days: HeatmapDay[], until: string, count: number): Cell[] {
  const end = toDate(until);
  const start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - count + 1);
  const byDate = new Map(days.map((d) => [d.date, d]));
  return Array.from({ length: count }, (_, i) => {
    const day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const iso = toIso(day);
    const found = byDate.get(iso);
    return {
      date: iso,
      value: Math.max(0, found?.value ?? 0),
      detail: found?.detail,
      weekday: day.getDay(),
      week: Math.floor((i + start.getDay()) / 7),
    };
  });
}

// Heatmap calendar (inspired by "Activity Heatmap Calendar", 21st.dev,
// @dhxwhy). Calendar view only. The calendar FILLS the space the card gives
// it: the squares grow up to the smaller of the available width and height.
// No sideways scroll: if it does not fit, it shows the most recent weeks and
// says so. Two-line summary (total, active days, streaks; best day, average
// per active day + the screen's `extras`). The pointed day (mouse, touch or
// arrows) shows on a line below, since touch has no hover. Color = steps of
// the theme accent; the intensity also goes in the day text and the
// aria-label (not only the color).
export function CalendarHeatmap({ days, until, count = 182, unit, label, extras = [], locale = "pt-BR", labels: labelOverrides }: CalendarHeatmapProps) {
  const l = { ...DEFAULT_LABELS, ...labelOverrides };
  const area = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [focus, setFocus] = useState(until);

  const weekdayNames = useMemo(() => {
    const f = new Intl.DateTimeFormat(locale, { weekday: "short" });
    // 2024-01-07 was a Sunday.
    return Array.from({ length: 7 }, (_, i) => f.format(new Date(2024, 0, 7 + i)));
  }, [locale]);
  const monthNames = useMemo(() => {
    const f = new Intl.DateTimeFormat(locale, { month: "short" });
    return Array.from({ length: 12 }, (_, i) => f.format(new Date(2024, i, 1)));
  }, [locale]);
  const dayMonth = useMemo(() => {
    const f = new Intl.DateTimeFormat(locale, { month: "2-digit", day: "2-digit" });
    return (iso: string) => f.format(toDate(iso));
  }, [locale]);
  const readable = (iso: string) => `${weekdayNames[toDate(iso).getDay()]}, ${dayMonth(iso)}`;

  // The calendar area is flex-1 and the calendar is drawn on top of it
  // (absolute): measuring does not change what is measured.
  useEffect(() => {
    const node = area.current;
    if (!node) return;
    const measure = () => {
      const r = node.getBoundingClientRect();
      setSize({ width: r.width, height: r.height });
    };
    const obs = new ResizeObserver(measure);
    obs.observe(node);
    measure();
    return () => obs.disconnect();
  }, []);

  const all = useMemo(() => build(days, until, count), [days, until, count]);
  const totalWeeks = (all[all.length - 1]?.week ?? 0) + 1;
  const usable = Math.max(0, size.width - WEEKDAY_COLUMN);
  const fits = Math.max(1, Math.floor((usable + GAP) / (SIZE_MIN + GAP)));
  const first = Math.max(0, totalWeeks - fits);
  const weeks = totalWeeks - first;
  const byWidth = Math.floor((usable - GAP * (weeks - 1)) / weeks);
  const byHeight = Math.floor((size.height - MONTH_ROW - GAP * 6) / 7);
  const side = Math.max(SIZE_MIN, Math.min(SIZE_MAX, byWidth, byHeight));
  // Minimum area height = the calendar at the size the width allows: on mobile
  // (card not stretched) there is no gap; stretched, it grows to the height.
  const naturalHeight = MONTH_ROW + 7 * Math.max(SIZE_MIN, Math.min(SIZE_MAX, byWidth)) + 6 * GAP;
  const cells = all.filter((c) => c.week >= first);
  const cut = cells.length < all.length;

  const maximum = Math.max(1, ...cells.map((c) => c.value));
  const level = (v: number) => (v <= 0 ? 0 : Math.min(4, Math.ceil((v / maximum) * 4)));
  const num = (v: number) => v.toLocaleString(locale);
  const withUnit = (v: number) => `${num(v)} ${v === 1 ? unit[0] : unit[1]}`;
  const inDays = (n: number) => `${n} ${n === 1 ? l.day : l.days}`;

  let total = 0;
  let active = 0;
  let longest = 0;
  let current = 0;
  let best: Cell | null = null;
  for (const c of cells) {
    total += c.value;
    if (c.value > 0) {
      active += 1;
      current += 1;
      longest = Math.max(longest, current);
      if (!best || c.value > best.value) best = c;
    } else current = 0;
  }

  const summary: HeatmapSummaryItem[] = [
    { label: unit[1].charAt(0).toUpperCase() + unit[1].slice(1), value: num(total) },
    { label: l.activeDays, value: num(active) },
    { label: l.longestStreak, value: inDays(longest) },
    { label: l.currentStreak, value: inDays(current) },
    { label: l.bestDay, value: best ? `${dayMonth(best.date)} · ${num(best.value)}` : "—" },
    { label: l.averagePerActiveDay, value: active ? oneDecimal.format(total / active) : "—" },
    ...extras,
  ];

  // Month label on the first week it appears. A month that starts glued to the
  // next (only a piece at the start) loses its label, otherwise the two
  // overlap on small squares.
  const months = cells
    .reduce<{ week: number; name: string }[]>((acc, c) => {
      const name = monthNames[Number(c.date.slice(5, 7)) - 1];
      if (acc[acc.length - 1]?.name !== name) acc.push({ week: c.week - first, name });
      return acc;
    }, [])
    .filter((m, i, list) => !list[i + 1] || (list[i + 1].week - m.week) * (side + GAP) >= 26);

  const focusCell = cells.find((c) => c.date === focus) ?? cells[cells.length - 1];

  const move = (e: KeyboardEvent, c: Cell) => {
    const step = { ArrowRight: 7, ArrowLeft: -7, ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const target = cells[cells.indexOf(c) + step];
    if (!target) return;
    setFocus(target.date);
    area.current?.querySelector<HTMLButtonElement>(`[data-date="${target.date}"]`)?.focus();
  };

  return (
    <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col gap-3">
      <dl className="grid grid-cols-4 gap-x-2 gap-y-3 max-[949px]:grid-cols-2">
        {summary.map((s) => (
          <div key={s.label} className="flex min-w-0 flex-col">
            <dt className="truncate text-2xs text-fg-3">{s.label}</dt>
            <dd className="mono truncate text-md font-semibold text-fg-1">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div ref={area} className="relative w-full flex-1" style={{ minHeight: naturalHeight }}>
        {size.width > 0 && (
          // Centered in height: when width is the limit (many weeks), the leftover
          // splits above and below, with no gap only at the foot of the card.
          <div role="group" aria-label={label} className="absolute inset-0 flex flex-col justify-center">
            <div className="relative text-2xs text-fg-3" style={{ height: MONTH_ROW, marginLeft: WEEKDAY_COLUMN }}>
              {months.map((m) => (
                <span key={`${m.name}-${m.week}`} className="absolute top-0" style={{ left: m.week * (side + GAP) }}>
                  {m.name}
                </span>
              ))}
            </div>
            <div className="flex">
              <div className="flex flex-col text-2xs text-fg-3" style={{ width: WEEKDAY_COLUMN, gap: GAP }}>
                {weekdayNames.map((d, i) => (
                  <span key={d} style={{ height: side, lineHeight: `${side}px` }}>
                    {i % 2 === 1 ? d : ""}
                  </span>
                ))}
              </div>
              <div
                className="grid grid-flow-col"
                style={{ gridTemplateRows: `repeat(7, ${side}px)`, gridAutoColumns: `${side}px`, gap: GAP }}
              >
                {cells.map((c) => (
                  <button
                    key={c.date}
                    type="button"
                    data-date={c.date}
                    aria-label={`${readable(c.date)}: ${c.detail ?? withUnit(c.value)}`}
                    tabIndex={c.date === focusCell?.date ? 0 : -1}
                    onPointerEnter={() => setFocus(c.date)}
                    onFocus={() => setFocus(c.date)}
                    onClick={() => setFocus(c.date)}
                    onKeyDown={(e) => move(e, c)}
                    className={`rounded-sm ${LEVEL[level(c.value)]} focus-visible:shadow-focus focus-visible:outline-none ${
                      c.date === focusCell?.date ? "ring-1 ring-[color:var(--fg-2)]" : ""
                    }`}
                    style={{ gridRow: c.weekday + 1, gridColumn: c.week - first + 1 }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span aria-live="polite" className="text-xs text-fg-2">
          {focusCell && (
            <>
              <span className="text-fg-1">{readable(focusCell.date)}</span> ·{" "}
              {focusCell.detail ?? withUnit(focusCell.value)}
            </>
          )}
        </span>
        <span aria-hidden className="flex items-center gap-1 text-2xs text-fg-3">
          {l.less}
          {LEVEL.map((cls) => (
            <span key={cls} className={`h-2.5 w-2.5 rounded-sm ${cls}`} />
          ))}
          {l.more}
        </span>
      </div>
      {cut && <span className="text-2xs text-fg-3">{l.cutNotice(weeks, cells.length, all.length)}</span>}
    </div>
  );
}
