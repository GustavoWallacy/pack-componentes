import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { createPortal } from "react-dom";
import { ChevronDown, RotateCcw, SlidersHorizontal, X, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { DateRangePicker, DateRangePanel } from "@/components/date-time/DateRangePicker";
import { dateRangeLabel, type DateRange, type DateRangePreset } from "@/components/date-time/dateRange";
import { Switch } from "@/components/switch/Switch";
import { FilterSelect, FilterSelectPanel, type Selection } from "@/components/dropdown/FilterSelect";
import { selectedCount, filterMaterial } from "@/components/dropdown/filterList";
import { Tooltip } from "@/components/tooltip/Tooltip";

export type DateRangeFilter = {
  type: "dateRange";
  id: string;
  value: DateRange;
  onChange: (range: DateRange) => void;
  presets: DateRangePreset[];
  /** The range the "Reset" action goes back to (a filter equal to it counts as inactive). */
  defaultValue: DateRange;
  /** Today as yyyy-MM-dd (passed in so the component never reads the clock). */
  today: string;
};
export type ListFilter = Selection & {
  type: "list";
  id: string;
  icon?: LucideIcon;
  width?: "w-56" | "w-64" | "w-72";
};
export type ToggleFilter = {
  type: "toggle";
  id: string;
  label: string;
  icon?: LucideIcon;
  value: boolean;
  onChange: (value: boolean) => void;
  /** Tooltip of the button (e.g. what changes when it is on). */
  tooltip?: string;
};
export type FilterBarItem = DateRangeFilter | ListFilter | ToggleFilter;

export interface FilterBarProps {
  /** The SINGLE list of filters: it draws the bar (desktop) and the sheet (phones). */
  filters: FilterBarItem[];
  onReset: () => void;
  /** Visible texts and accessible labels. Override to translate. */
  labels?: Partial<FilterBarLabels>;
}

export type FilterBarLabels = {
  filters: string;
  dateRange: string;
  reset: string;
  resetTooltip: string;
  close: string;
  closeFilters: string;
  showResults: string;
  all: string;
  /** Summary of a multi-select with N chosen values. */
  chosen: (count: number) => string;
};

const DEFAULT_LABELS: FilterBarLabels = {
  filters: "Filtros",
  dateRange: "Período",
  reset: "Limpar",
  resetTooltip: "Volta o período e os filtros ao padrão da página",
  close: "Fechar",
  closeFilters: "Fechar filtros",
  showResults: "Mostrar resultados",
  all: "Todos",
  chosen: (n) => (n === 1 ? "1 selecionado" : `${n} selecionados`),
};

/** How many filters are away from their default (badge of the "Filters" button on phones). */
function countActive(filters: FilterBarItem[]): number {
  return filters.reduce((n, f) => {
    if (f.type === "dateRange") {
      return n + (f.value.from !== f.defaultValue.from || f.value.to !== f.defaultValue.to ? 1 : 0);
    }
    if (f.type === "toggle") return n + (f.value ? 1 : 0);
    return n + selectedCount(f);
  }, 0);
}

function ToggleFilterButton({ filter }: { filter: ToggleFilter }) {
  const Icon = filter.icon;
  const button = (
    <button
      type="button"
      onClick={() => filter.onChange(!filter.value)}
      aria-pressed={filter.value}
      aria-label={filter.label}
      className={cn(
        "inline-flex h-8 shrink-0 items-center gap-2 whitespace-nowrap px-3 text-xs transition-colors duration-120 focus-visible:shadow-focus focus-visible:outline-none",
        filterMaterial(filter.value),
      )}
    >
      {Icon && <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />}
      <span className="max-[1365px]:hidden">{filter.label}</span>
    </button>
  );
  return <Tooltip text={filter.tooltip}>{button}</Tooltip>;
}

// Sheet section: a header that opens and closes (one open at a time) with a
// summary of what is chosen; the content is the same panel of the desktop popover.
function SheetSection({
  filter,
  open,
  onToggle,
  labels,
}: {
  filter: DateRangeFilter | ListFilter;
  open: boolean;
  onToggle: () => void;
  labels: FilterBarLabels;
}) {
  const title = filter.type === "dateRange" ? labels.dateRange : filter.label;
  const summary =
    filter.type === "dateRange"
      ? dateRangeLabel(filter.value, filter.presets)
      : filter.multiple
        ? filter.value.length > 0
          ? labels.chosen(filter.value.length)
          : labels.all
        : filter.value !== null
          ? (filter.options.find((o) => o.value === filter.value)?.label ?? filter.value)
          : labels.all;
  return (
    <section className="border-b border-[color:var(--line-1)]">
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex min-h-12 w-full items-center gap-3 text-left">
        <span className="flex-1 text-sm font-medium text-fg-1">{title}</span>
        <span className="truncate text-xs text-fg-3">{summary}</span>
        <ChevronDown
          className={cn("h-4 w-4 shrink-0 text-fg-3 transition-transform duration-200 ease-ds", open && "rotate-180")}
          strokeWidth={1.5}
        />
      </button>
      {open && (
        <div className="pb-3">
          {filter.type === "dateRange" ? <DateRangePanel {...filter} /> : <FilterSelectPanel {...filter} />}
        </div>
      )}
    </section>
  );
}

// Bottom sheet for phones: slides up from the bottom, in a portal on <body>;
// Esc and the backdrop close it. Like Modal: the page behind does not scroll,
// focus moves into the sheet, is trapped there with Tab and returns to the
// button that opened it.
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function Sheet({
  open,
  onClose,
  closeLabel,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  closeLabel: string;
  title: string;
  children: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  // Read by the key handler without re-running the effect (and re-focusing) on every parent render.
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    box.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close.current();
      if (e.key !== "Tab" || !box.current) return;
      const items = [...box.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (items.length === 0) return e.preventDefault();
      const [first, last] = [items[0], items[items.length - 1]];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === box.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      opener?.focus?.();
    };
  }, [open]);
  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-50 min-[950px]:hidden">
      <button
        type="button"
        tabIndex={-1}
        aria-label={closeLabel}
        onClick={onClose}
        className="absolute inset-0 bg-[rgba(0,0,0,0.55)]"
      />
      <motion.div
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        initial={reduceMotion ? false : { y: "100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
        className="absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col rounded-t-lg border-t border-[color:var(--line-1)] bg-surface-2 shadow-lg outline-none"
      >
        {children}
      </motion.div>
    </div>,
    document.body,
  );
}

/**
 * Filter bar - the "one list, two forms" contract: the page passes the list
 * once; on desktop it becomes a row of buttons with floating popovers, on
 * phones (< 950px) a "Filters" button with the number of active filters opens
 * a bottom sheet with the same entries. A new filter is added once.
 */
export function FilterBar({ filters, onReset, labels: labelOverrides }: FilterBarProps) {
  const labels = { ...DEFAULT_LABELS, ...labelOverrides };
  const [sheet, setSheet] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const active = countActive(filters);

  return (
    <>
      <div className="flex flex-wrap items-center justify-end gap-2 max-[949px]:hidden">
        {filters.map((f) =>
          f.type === "dateRange" ? (
            <DateRangePicker key={f.id} {...f} />
          ) : f.type === "list" ? (
            <FilterSelect key={f.id} {...f} />
          ) : (
            <ToggleFilterButton key={f.id} filter={f} />
          ),
        )}
        <Tooltip text={labels.resetTooltip}>
          <button
            type="button"
            onClick={onReset}
            aria-label={labels.reset}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-xs text-fg-3 hover:bg-surface-3 hover:text-fg-1 focus-visible:shadow-focus focus-visible:outline-none"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span className="max-[1365px]:hidden">{labels.reset}</span>
          </button>
        </Tooltip>
      </div>

      <div className="flex justify-end min-[950px]:hidden">
        <button
          type="button"
          onClick={() => setSheet(true)}
          className={cn("inline-flex h-10 items-center gap-2 px-4 text-sm font-medium", filterMaterial(active > 0))}
        >
          <SlidersHorizontal className="h-4 w-4" strokeWidth={1.5} />
          {labels.filters}
          {active > 0 && (
            <span className="mono inline-grid h-5 min-w-5 place-items-center rounded-full bg-acento px-1 text-2xs font-semibold text-acento-sobre">
              {active}
            </span>
          )}
        </button>
      </div>

      <Sheet open={sheet} onClose={() => setSheet(false)} closeLabel={labels.closeFilters} title={labels.filters}>
        <div className="flex items-center justify-between border-b border-[color:var(--line-1)] px-4 py-3">
          <span className="text-md font-semibold text-fg-1">{labels.filters}</span>
          <button
            type="button"
            onClick={() => setSheet(false)}
            aria-label={labels.close}
            className="grid h-10 w-10 place-items-center rounded text-fg-2 hover:bg-surface-3"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4">
          {filters.map((f) =>
            f.type === "toggle" ? (
              <label key={f.id} className="flex min-h-12 items-center gap-3 border-b border-[color:var(--line-1)]">
                <span className="flex-1 text-sm font-medium text-fg-1">{f.label}</span>
                <Switch checked={f.value} onChange={f.onChange} label={f.label} />
              </label>
            ) : (
              <SheetSection
                key={f.id}
                filter={f}
                open={section === f.id}
                onToggle={() => setSection(section === f.id ? null : f.id)}
                labels={labels}
              />
            ),
          )}
        </div>
        <div className="flex gap-2 border-t border-[color:var(--line-1)] p-4">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded border border-[color:var(--line-2)] text-sm text-fg-1"
          >
            <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
            {labels.reset}
          </button>
          <button
            type="button"
            onClick={() => setSheet(false)}
            className="h-11 flex-1 rounded bg-acento text-sm font-semibold text-acento-sobre"
          >
            {labels.showResults}
          </button>
        </div>
      </Sheet>
    </>
  );
}
