import { useState } from "react";
import { addDays, addMonths, format, isSameMonth, parse, startOfMonth, startOfWeek, subMonths } from "date-fns";
import { motion } from "framer-motion";
import { CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { Popover } from "@/components/dropdown/Popover";
import { useDropdownAnimation } from "@/components/dropdown/dropdownAnimation";
import { filterMaterial } from "@/components/dropdown/filterList";
import { SHORT_MONTHS, YEARS_PER_PAGE, yearsOfPage } from "./calendarNav";
import { fullDate, dateRangeLabel, type DateRange, type DateRangePreset } from "./dateRange";

export type { DateRange, DateRangePreset };

// ISO -> LOCAL Date (never new Date('yyyy-MM-dd'), which lands on the previous day west of UTC).
const toDate = (iso: string) => parse(iso, "yyyy-MM-dd", new Date());
const toIso = (d: Date) => format(d, "yyyy-MM-dd");
const WEEKDAYS = ["S", "T", "Q", "Q", "S", "S", "D"];
const LONG_MONTHS = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

type View = "days" | "months" | "years";

export type CalendarProps = {
  value: DateRange;
  /** Today in ISO (marks the day in the calendar). */
  today: string;
  onApply: (r: DateRange) => void;
  /** Single-day mode: one click picks ONE day and applies it ({ from: day, to: day }), with no range footer. */
  single?: boolean;
  /** Single-day mode with nothing chosen yet: `value` only sets the month shown, no day is highlighted as picked. */
  unset?: boolean;
};

/**
 * Calendar. Always 6 weeks and the same box across the three views (days,
 * months, years), so the cursor does not lose the arrows when switching.
 * Two clicks mark the range; "Apply" confirms.
 */
export function Calendar({ value, today, onApply, single = false, unset = false }: CalendarProps) {
  const [draft, setDraft] = useState<{ from: string; to: string | null }>(unset ? { from: "", to: null } : value);
  const [month, setMonth] = useState(() => startOfMonth(toDate(value.to)));
  const [view, setView] = useState<View>("days");
  const [yearPage, setYearPage] = useState(() => month.getFullYear());

  const start = startOfWeek(startOfMonth(month), { weekStartsOn: 1 });
  const days = Array.from({ length: 42 }, (_, i) => addDays(start, i));

  const pick = (iso: string) => {
    if (single) return onApply({ from: iso, to: iso });
    if (!draft.from || draft.to) setDraft({ from: iso, to: null });
    else if (iso < draft.from) setDraft({ from: iso, to: draft.from });
    else setDraft({ from: draft.from, to: iso });
  };

  const back = () =>
    view === "days" ? setMonth(subMonths(month, 1)) : view === "months" ? setMonth(new Date(month.getFullYear() - 1, month.getMonth(), 1)) : setYearPage(yearPage - YEARS_PER_PAGE);
  const forward = () =>
    view === "days" ? setMonth(addMonths(month, 1)) : view === "months" ? setMonth(new Date(month.getFullYear() + 1, month.getMonth(), 1)) : setYearPage(yearPage + YEARS_PER_PAGE);

  const title =
    view === "days" ? `${LONG_MONTHS[month.getMonth()]} ${month.getFullYear()}` : view === "months" ? String(month.getFullYear()) : `${yearsOfPage(yearPage)[0]} – ${yearsOfPage(yearPage)[11]}`;
  const onTitleClick = () => {
    if (view === "days") setView("months");
    else if (view === "months") {
      setYearPage(month.getFullYear());
      setView("years");
    }
  };

  const gridCell = (selected: boolean, current: boolean) =>
    `grid h-full place-items-center rounded text-xs transition-colors duration-120 hover:bg-surface-3 ${
      selected ? "bg-acento font-semibold text-acento-sobre hover:bg-acento" : current ? "text-acento-texto shadow-[inset_0_0_0_1px_var(--accent-color)]" : "text-fg-1"
    }`;

  return (
    <div className={`flex w-[18.5rem] flex-col p-3 ${single ? "" : "max-[949px]:w-full"}`}>
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={onTitleClick}
          disabled={view === "years"}
          className="rounded px-1.5 py-1 text-sm font-medium text-fg-1 hover:bg-surface-3 disabled:hover:bg-transparent"
        >
          {title}
        </button>
        <div className="flex gap-0.5">
          <button type="button" onClick={back} aria-label="Anterior" className="grid h-7 w-7 place-items-center rounded text-fg-2 hover:bg-surface-3 hover:text-fg-1 max-[949px]:h-10 max-[949px]:w-10">
            <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <button type="button" onClick={forward} aria-label="Próximo" className="grid h-7 w-7 place-items-center rounded text-fg-2 hover:bg-surface-3 hover:text-fg-1 max-[949px]:h-10 max-[949px]:w-10">
            <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* The 6-week day grid sets the height (always 42 days, so it never jumps);
          the month and year grids are laid over it at the same size. */}
      <div className="relative">
        <div aria-hidden={view !== "days" || undefined} className={view === "days" ? "" : "invisible"}>
            <div className="mb-1.5 grid grid-cols-7">
              {WEEKDAYS.map((d, i) => (
                <span key={i} className="mono text-center text-2xs uppercase text-fg-3">{d}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-y-1">
              {days.map((d) => {
                const iso = toIso(d);
                const end = draft.to ?? draft.from;
                const edge = iso === draft.from || iso === draft.to;
                const middle = !!draft.to && iso > draft.from && iso < draft.to;
                const outside = !isSameMonth(d, month);
                return (
                  <div
                    key={iso}
                    className={`grid h-8 place-items-center ${middle || (edge && draft.to && draft.from !== draft.to) ? "bg-acento-soft" : ""} ${
                      iso === draft.from && draft.to ? "rounded-l-[9px]" : ""
                    } ${iso === end && draft.to ? "rounded-r-[9px]" : ""}`}
                  >
                    <button
                      type="button"
                      onClick={() => pick(iso)}
                      aria-pressed={edge}
                      aria-label={fullDate(iso)}
                      className={`mono grid h-7 w-7 place-items-center rounded text-xs tabular-nums transition-colors duration-120 ${
                        edge
                          ? "bg-acento font-semibold text-acento-sobre"
                          : iso === today
                            ? "text-acento-texto shadow-[inset_0_0_0_1px_var(--accent-color)]"
                            : outside
                              ? "text-fg-4 hover:shadow-[inset_0_0_0_1px_var(--line-2)]"
                              : "text-fg-1 hover:shadow-[inset_0_0_0_1px_var(--line-2)]"
                      }`}
                    >
                      {d.getDate()}
                    </button>
                  </div>
                );
              })}
            </div>
        </div>
        {view === "months" && (
          <div className="absolute inset-0 grid grid-cols-3 grid-rows-4 gap-1">
            {SHORT_MONTHS.map((m, i) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMonth(new Date(month.getFullYear(), i, 1));
                  setView("days");
                }}
                className={gridCell(i === month.getMonth(), i === toDate(today).getMonth() && month.getFullYear() === toDate(today).getFullYear())}
              >
                {m}
              </button>
            ))}
          </div>
        )}
        {view === "years" && (
          <div className="absolute inset-0 grid grid-cols-3 grid-rows-4 gap-1">
            {yearsOfPage(yearPage).map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => {
                  setMonth(new Date(y, month.getMonth(), 1));
                  setView("months");
                }}
                className={`mono ${gridCell(y === month.getFullYear(), y === toDate(today).getFullYear())}`}
              >
                {y}
              </button>
            ))}
          </div>
        )}
      </div>

      {!single && (
        <div className="-mx-3 mt-3 flex items-center gap-2 border-t border-[color:var(--line-1)] px-3 pt-3">
          <span className="mono flex-1 text-xs text-fg-2">
            {fullDate(draft.from)} – {draft.to ? fullDate(draft.to) : <span className="text-fg-3">fim?</span>}
          </span>
          <button
            type="button"
            disabled={!draft.to}
            onClick={() => draft.to && onApply({ from: draft.from, to: draft.to })}
            className="h-8 rounded border border-transparent bg-acento px-3 text-xs font-medium text-acento-sobre transition-colors duration-120 hover:opacity-90 focus-visible:shadow-focus focus-visible:outline-none disabled:cursor-not-allowed disabled:border-[color:var(--line-2)] disabled:bg-surface-3 disabled:text-fg-3 disabled:opacity-60 disabled:hover:opacity-60 max-[949px]:h-10"
          >
            Aplicar
          </button>
        </div>
      )}
    </div>
  );
}

export type DateRangePanelProps = {
  value: DateRange;
  onChange: (r: DateRange) => void;
  presets: DateRangePreset[];
  /** Today in ISO (marks the day in the calendar). */
  today: string;
  /** After applying (closes the popover). */
  onApplied?: () => void;
};

/**
 * Shortcuts + calendar. Desktop: presets in a column on the left; mobile
 * (e.g. inside a drawer): presets as pills above the calendar.
 */
export function DateRangePanel({ value, onChange, presets, today, onApplied }: DateRangePanelProps) {
  const apply = (r: DateRange) => {
    onChange(r);
    onApplied?.();
  };
  return (
    <div className="flex max-[949px]:flex-col">
      <div className="flex w-40 flex-col gap-0.5 border-r border-[color:var(--line-1)] p-2 max-[949px]:w-full max-[949px]:flex-row max-[949px]:flex-wrap max-[949px]:gap-1.5 max-[949px]:border-b max-[949px]:border-r-0 max-[949px]:px-3">
        {presets.map((s) => {
          const active = s.range.from === value.from && s.range.to === value.to;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => apply(s.range)}
              aria-pressed={active}
              className={`flex h-8 items-center rounded px-2.5 text-xs transition-colors duration-120 hover:bg-surface-3 hover:text-fg-1 max-[949px]:h-10 max-[949px]:border max-[949px]:border-[color:var(--line-1)] max-[949px]:px-3 ${
                active ? "bg-surface-3 font-medium text-fg-1 max-[949px]:border-acento max-[949px]:bg-acento-soft max-[949px]:text-acento-texto" : "text-fg-2"
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </div>
      {/* key: the calendar reopens on the current range when it changes from outside (shortcut, reset). */}
      <Calendar key={`${value.from}|${value.to}`} value={value} today={today} onApply={apply} />
    </div>
  );
}

export type DateRangePickerProps = Omit<DateRangePanelProps, "onApplied"> & {
  /** The screen's default range: away from it the field turns active (the default shortcut or a reset brings it back). */
  defaultValue: DateRange;
  /** Popover side (default: left, opens toward the inside of the screen). */
  align?: "left" | "right";
};

type Mode = "calendar" | "ranges";

/**
 * Date-range field for filter bars (desktop). The label opens ONLY the calendar
 * (with month and year pickers); the chevron opens the ready-made ranges
 * ("Select range"), and "Custom" leads to the calendar. On mobile, use
 * `DateRangePanel` in a drawer (pills + calendar).
 */
export function DateRangePicker({ defaultValue, align = "left", value, onChange, presets, today }: DateRangePickerProps) {
  const [mode, setMode] = useState<Mode | null>(null);
  const { option } = useDropdownAnimation();
  const active = value.from !== defaultValue.from || value.to !== defaultValue.to;
  const currentPreset = presets.find((s) => s.range.from === value.from && s.range.to === value.to);
  const toggle = (m: Mode) => setMode((current) => (current === m ? null : m));
  const apply = (r: DateRange) => {
    onChange(r);
    setMode(null);
  };
  const half = "inline-flex h-full items-center hover:bg-[color:var(--line-1)] focus-visible:shadow-focus focus-visible:outline-none";
  const menuRow = (checked: boolean) =>
    `flex h-8 items-center justify-between gap-2 rounded px-2.5 text-xs text-fg-1 hover:bg-surface-3 ${checked ? "font-medium" : ""}`;

  return (
    <Popover
      open={mode !== null}
      onClose={() => setMode(null)}
      align={mode === "ranges" ? "right" : align}
      trigger={
        <div
          className={`inline-flex h-8 shrink-0 items-center overflow-hidden text-xs transition-colors duration-120 ${filterMaterial(active)} ${
            mode ? "shadow-focus" : ""
          }`}
        >
          <button type="button" onClick={() => toggle("calendar")} aria-expanded={mode === "calendar"} className={`${half} gap-2 whitespace-nowrap pl-3 pr-2`}>
            <CalendarDays className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
            {dateRangeLabel(value, presets)}
          </button>
          <span aria-hidden className="h-4 w-px bg-current opacity-25" />
          <button
            type="button"
            onClick={() => toggle("ranges")}
            aria-expanded={mode === "ranges"}
            aria-haspopup="menu"
            aria-label="Selecionar período"
            className={`${half} pl-1.5 pr-2.5`}
          >
            <ChevronDown className={`h-3.5 w-3.5 opacity-60 transition-transform duration-200 ease-ds ${mode === "ranges" ? "rotate-180" : ""}`} strokeWidth={1.5} />
          </button>
        </div>
      }
    >
      {mode === "ranges" ? (
        <div role="menu" aria-label="Selecionar período" className="flex w-44 flex-col p-1">
          <span className="label-micro px-2.5 pb-1 pt-1.5">Selecionar período</span>
          {presets.map((s, i) => (
            <motion.button
              key={s.id}
              {...option(i)}
              type="button"
              role="menuitemradio"
              aria-checked={s === currentPreset}
              onClick={() => apply(s.range)}
              className={menuRow(s === currentPreset)}
            >
              {s.label}
              {s === currentPreset && <Check className="h-3.5 w-3.5 text-acento-texto" strokeWidth={2} />}
            </motion.button>
          ))}
          <motion.button
            {...option(presets.length)}
            type="button"
            role="menuitemradio"
            aria-checked={!currentPreset}
            onClick={() => setMode("calendar")}
            className={menuRow(!currentPreset)}
          >
            Personalizado
            {!currentPreset && <Check className="h-3.5 w-3.5 text-acento-texto" strokeWidth={2} />}
          </motion.button>
        </div>
      ) : (
        // key: reopens on the current range when it changes from outside (shortcut, reset).
        // The wrapper fixes the width: on mobile the calendar is `w-full` (made for a drawer) and would collapse inside a shrink-to-fit popover.
        <div className="w-[18.5rem]">
          <Calendar key={`${value.from}|${value.to}`} value={value} today={today} onApply={apply} />
        </div>
      )}
    </Popover>
  );
}
