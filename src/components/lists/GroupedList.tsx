import { useEffect, useState, type ReactNode } from "react";
import { Check, Info, Minus, Plus, type LucideIcon } from "lucide-react";
import { RichTooltip } from "@/components/tooltip/RichTooltip";

/** A folder: icon, name and the subtitle shown while nothing in it is selected. */
export type GroupedListGroup = { id: string; label: string; description: string; icon: LucideIcon };

/** `disabled`: shown dimmed, with the reason in `detail` (e.g. "Already in slot 2"). */
export type GroupedListOption = {
  id: string;
  label: string;
  detail?: string;
  /** Id of the folder (GroupedListGroup) the option lives in. */
  group: string;
  disabled?: boolean;
  /** Explanation shown in a rich tooltip behind an "i" icon. */
  explanation?: string;
};

export type GroupedListProps = {
  title: string;
  /** The folders, in order; a folder with no option disappears. */
  groups: GroupedListGroup[];
  options: GroupedListOption[];
  /** Selected ids: one (single choice) or several (multiple choice). */
  selected: string[];
  onChange: (selected: string[]) => void;
  multiple?: boolean;
  /** In multiple choice, the minimum that must stay selected. */
  minimum?: number;
  /**
   * Setting for the selected option (Total or %, Type...), right below it.
   * Every setting that depends on the option goes HERE, never in a separate
   * control after the list.
   */
  selectedExtra?: (id: string) => ReactNode;
  /** Prefix of the accessible name of the explanation button ("What is X"). */
  explanationLabel?: string;
};

// Options in folders (reference: the "icon, sub-header and plus/minus"
// accordion from 21st.dev, @anubra266). Each folder shows an icon, name,
// subtitle (what is selected in it, or the description) and +/-; one open at
// a time, starting with the folder of the current choice. A folder with no
// option disappears. Each option may have an "i" icon (rich tooltip with the
// explanation) and, when selected, a setting right below it.
export function GroupedList({
  title, groups: all, options, selected, onChange, multiple, minimum = 1, selectedExtra, explanationLabel = "O que é",
}: GroupedListProps) {
  const groups = all.filter((g) => options.some((o) => o.group === g.id));
  const initial = options.find((o) => selected.includes(o.id))?.group ?? groups[0]?.id ?? null;
  const [open, setOpen] = useState<string | null>(initial);
  // Below 950px there is no room beside the option: the explanation opens above it.
  const [narrow, setNarrow] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 949px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 949px)");
    const onChange = () => setNarrow(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = (id: string) => {
    if (!multiple) return onChange([id]);
    if (selected.includes(id)) {
      if (selected.length > minimum) onChange(selected.filter((e) => e !== id));
    } else onChange([...selected, id]);
  };

  return (
    <div role="group" aria-label={title} className="flex flex-col gap-1">
      <span className="label-micro px-1">{title}</span>
      <div className="flex flex-col divide-y divide-[color:var(--line-1)] overflow-hidden rounded-md border">
        {groups.map((g) => {
          const Icon = g.icon;
          const inGroup = options.filter((o) => o.group === g.id);
          const selectedHere = inGroup.filter((o) => selected.includes(o.id));
          const isOpen = open === g.id;
          return (
            <div key={g.id} className={isOpen ? "bg-[color:var(--line-1)]" : ""}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : g.id)}
                className="flex w-full items-start gap-3 px-3 py-2.5 text-left transition-colors duration-120 ease-ds hover:bg-[color:var(--line-1)] focus-visible:shadow-focus focus-visible:outline-none"
              >
                <Icon aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-acento-texto" strokeWidth={1.5} />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-sm font-medium text-fg-1">
                    {g.label} <span className="mono text-2xs font-normal text-fg-3">{inGroup.length}</span>
                  </span>
                  <span className={`truncate text-xs ${selectedHere.length ? "text-acento-texto" : "text-fg-3"}`}>
                    {selectedHere.length ? selectedHere.map((o) => o.label).join(", ") : g.description}
                  </span>
                </span>
                {isOpen ? (
                  <Minus aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-fg-3" strokeWidth={1.5} />
                ) : (
                  <Plus aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-fg-3" strokeWidth={1.5} />
                )}
              </button>
              {isOpen && (
                <div className="flex flex-col gap-0.5 px-2 pb-2 pl-9">
                  {inGroup.map((o) => {
                    const active = selected.includes(o.id);
                    const extra = active ? selectedExtra?.(o.id) : null;
                    return (
                      <div key={o.id} className="flex flex-col">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            role={multiple ? "checkbox" : "radio"}
                            aria-checked={active}
                            disabled={o.disabled}
                            onClick={() => toggle(o.id)}
                            className={`flex min-w-0 flex-1 items-center gap-2 rounded px-2 py-1.5 text-left text-sm transition-colors duration-120 ease-ds focus-visible:shadow-focus focus-visible:outline-none disabled:cursor-not-allowed disabled:text-fg-3 ${
                              active ? "bg-acento-soft font-medium text-acento-texto" : "text-fg-1 enabled:hover:bg-[color:var(--line-1)]"
                            }`}
                          >
                            <span className="flex-1">
                              {o.label}
                              {o.detail && <span className="block text-xs font-normal text-fg-3">{o.detail}</span>}
                            </span>
                            {active && <Check className="h-4 w-4 shrink-0" strokeWidth={2} />}
                          </button>
                          {/* What the option is: rich tooltip; on mobile a tap opens it (40px target). */}
                          {o.explanation && (
                            <RichTooltip icon={Info} title={o.label} description={o.explanation} side={narrow ? "top" : "left"} tapToToggle>
                              <button
                                type="button"
                                aria-label={`${explanationLabel} ${o.label}`}
                                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-fg-3 hover:bg-[color:var(--line-1)] hover:text-fg-1 focus-visible:shadow-focus focus-visible:outline-none max-[949px]:h-10 max-[949px]:w-10"
                              >
                                <Info className="h-4 w-4" strokeWidth={1.5} />
                              </button>
                            </RichTooltip>
                          )}
                        </div>
                        {extra && <div className="pb-1 pl-2 pr-10 pt-1.5">{extra}</div>}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
