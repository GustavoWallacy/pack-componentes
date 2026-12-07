import { Tooltip } from "@/components/tooltip/Tooltip";

export type StatsTableRow = { key: string; label: string; value: number };

export type StatsTableSection = {
  id: string;
  /** Header of the left column (e.g. "Region", "Channel"). */
  title: string;
  /** Header of the number column (e.g. "Orders"). */
  valueLabel: string;
  rows: StatsTableRow[];
  total: number;
  /** Key chosen in this section (highlighted); null = none. */
  selected: string | null;
};

export type StatsTableProps = {
  /** Two stacked sections (e.g. region on top, channel below). */
  sections: [StatsTableSection, StatsTableSection];
  /** Row click: selects (or clears, if already selected). The consumer recomputes the other section. */
  onSelect: (section: string, key: string | null) => void;
  formatValue?: (v: number) => string;
  /** Label of the total line. */
  totalLabel?: string;
  /** Text shown while a selection is active. */
  filterNotice?: string;
  /** Label of the button that clears the selection. */
  clearLabel?: string;
};

const defaultFormat = (v: number) => v.toLocaleString("pt-BR");

function Section({ section, onSelect, fmt, totalLabel }: { section: StatsTableSection; onSelect: StatsTableProps["onSelect"]; fmt: (v: number) => string; totalLabel: string }) {
  return (
    <div role="group" aria-label={section.title} className="flex min-h-0 flex-col" data-filter-source="">
      <div className="flex items-center justify-between gap-3 px-2 pb-1">
        <span className="label-micro">{section.title}</span>
        <span className="label-micro">{section.valueLabel}</span>
      </div>
      <ul className="flex max-h-56 flex-col overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {section.rows.map((r) => {
          const active = section.selected === r.key;
          return (
            <li key={r.key}>
              <button
                type="button"
                aria-pressed={active}
                data-filter-cross=""
                onClick={() => onSelect(section.id, active ? null : r.key)}
                className={`flex w-full min-w-0 items-center justify-between gap-3 rounded px-2 py-1.5 text-left text-sm transition-colors duration-120 ease-ds focus-visible:shadow-focus focus-visible:outline-none max-[949px]:py-2.5 ${
                  active ? "bg-acento-soft font-medium text-acento-texto" : "text-fg-1 hover:bg-[color:var(--line-1)]"
                } ${r.value === 0 && !active ? "text-fg-3" : ""}`}
              >
                <Tooltip text={r.label}>
                  <span className="min-w-0 truncate">{r.label}</span>
                </Tooltip>
                <span className="mono shrink-0">{fmt(r.value)}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-1 flex items-center justify-between gap-3 border-t border-[color:var(--line-1)] px-2 pt-1.5 text-sm font-semibold text-fg-1">
        <span>{totalLabel}</span>
        <span className="mono">{fmt(section.total)}</span>
      </div>
    </div>
  );
}

// Statistics table: two "label x number" lists stacked and separated in the
// middle, with cross filtering. Selecting a row in one section slices the
// other (the consumer recomputes it). Clicking again clears.
export function StatsTable({
  sections, onSelect, formatValue = defaultFormat, totalLabel = "Total",
  filterNotice = "Filtrando pelas linhas destacadas.", clearLabel = "Limpar",
}: StatsTableProps) {
  const filter = sections.find((s) => s.selected !== null);
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <Section section={sections[0]} onSelect={onSelect} fmt={formatValue} totalLabel={totalLabel} />
      <div className="border-t border-[color:var(--line-2)]" />
      <Section section={sections[1]} onSelect={onSelect} fmt={formatValue} totalLabel={totalLabel} />
      {filter && (
        <p className="text-xs text-fg-3">
          {filterNotice}{" "}
          <button
            type="button"
            onClick={() => sections.forEach((s) => s.selected !== null && onSelect(s.id, null))}
            className="text-acento-texto underline hover:no-underline"
          >
            {clearLabel}
          </button>
        </p>
      )}
    </div>
  );
}
