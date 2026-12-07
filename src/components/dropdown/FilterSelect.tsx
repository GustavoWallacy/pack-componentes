import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Check, ChevronDown, Search, type LucideIcon } from "lucide-react";
import { useDropdownAnimation } from "./dropdownAnimation";
import { Popover } from "./Popover";
import { filterMaterial, selectedCount } from "./filterList";

export type FilterOption = {
  value: string;
  /** Displayed text; defaults to `value` (the filter always uses the value). */
  label?: string;
  /** Number shown beside the option (e.g. items in this category). */
  count?: number;
  /** Data color of the option, drawn as a dot before the label. */
  color?: string;
};

type Base = {
  label: string;
  options: FilterOption[];
  /** Text when the search finds nothing. */
  empty?: string;
  /** Search field; default = only when there are more than 6 options. */
  search?: boolean;
};
export type MultiSelection = Base & { multiple: true; value: string[]; onChange: (v: string[]) => void };
export type SingleSelection = Base & { multiple?: false; value: string | null; onChange: (v: string | null) => void };
export type Selection = MultiSelection | SingleSelection;

// Accent- and case-insensitive search.
const normalize = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

function Mark({ checked, partial }: { checked: boolean; partial?: boolean }) {
  return (
    <span
      aria-hidden
      className={`grid h-4 w-4 shrink-0 place-items-center rounded-[5px] border ${
        checked || partial ? "border-acento bg-acento text-acento-sobre" : "border-[color:var(--line-2)] bg-surface-2"
      }`}
    >
      {checked ? <Check className="h-3 w-3" strokeWidth={2.4} /> : partial ? <span className="h-0.5 w-2 rounded-full bg-current" /> : null}
    </span>
  );
}

function Dot({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 8 8" aria-hidden className="h-2 w-2 shrink-0">
      <circle cx="4" cy="4" r="3.5" fill={color} stroke="var(--line-2)" strokeWidth="1" />
    </svg>
  );
}

/**
 * Option list: search, "Selecionar todos" (over what the search shows) and one row
 * per option with the count in mono. The same list goes in the popover
 * (desktop) and can go in a drawer (mobile).
 *
 * Multiple mode follows the "empty = no filter = everything checked" model:
 * the UI shows the effective set, while `onChange` receives [] when all or none
 * are checked. "None" only lives while the list is open (it is the step of
 * unchecking everything to pick a few); closing without choosing keeps no filter.
 */
export function FilterSelectPanel(props: Selection & { onPick?: () => void }) {
  const { label, options, empty = "Nada encontrado.", search, onPick } = props;
  const [term, setTerm] = useState("");
  const { option } = useDropdownAnimation();
  const withSearch = search ?? options.length > 6;
  const t = normalize(term.trim());
  const filtered = t ? options.filter((o) => normalize(o.label ?? o.value).includes(t)) : options;

  const [none, setNone] = useState(false);
  const allValues = options.map((o) => o.value);
  const effective = props.multiple ? (props.value.length > 0 ? props.value : none ? [] : allValues) : [];
  const commit = (list: string[]) => {
    if (!props.multiple) return;
    setNone(list.length === 0);
    props.onChange(list.length === 0 || allValues.every((v) => list.includes(v)) ? [] : list);
  };
  const isChecked = (v: string) => (props.multiple ? effective.includes(v) : props.value === v);

  const toggle = (v: string) => {
    if (props.multiple) {
      commit(effective.includes(v) ? effective.filter((x) => x !== v) : [...effective, v]);
    } else {
      const single = props as SingleSelection;
      single.onChange(single.value === v ? null : v);
      onPick?.();
    }
  };

  const visible = filtered.map((o) => o.value);
  const all = !!props.multiple && visible.length > 0 && visible.every((v) => effective.includes(v));
  const some = !!props.multiple && !all && visible.some((v) => effective.includes(v));
  const toggleAll = () => {
    if (!props.multiple) return;
    commit(all ? effective.filter((v) => !visible.includes(v)) : Array.from(new Set([...effective, ...visible])));
  };

  // Keyboard: on open, focus goes to the chosen option (or the search, or the
  // first option); arrows move between options (from the search too), Home/End
  // jump to the ends. Enter/Space pick (they are buttons); Tab still works.
  const root = useRef<HTMLDivElement>(null);
  const items = () => Array.from(root.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? []);
  useEffect(() => {
    const el = root.current;
    // Touch screens: no auto focus (it would pop the keyboard up over the list).
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const chosen = el.querySelector<HTMLElement>('[role="option"][aria-selected="true"]');
    const target = withSearch ? el.querySelector<HTMLElement>("input") : (chosen ?? items()[0]);
    target?.focus({ preventScroll: true });
    if (!withSearch) chosen?.scrollIntoView({ block: "nearest" });
    // Only on mount: the list opening.
  }, []);
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    const list = items();
    if (!list.length) return;
    // From the search, Home/End move the caret: leave them alone.
    const inSearch = (e.target as HTMLElement).tagName === "INPUT";
    if (inSearch && e.key !== "ArrowDown") return;
    e.preventDefault();
    const i = list.indexOf(document.activeElement as HTMLElement);
    const next =
      e.key === "Home" ? 0
      : e.key === "End" ? list.length - 1
      : e.key === "ArrowDown" ? (i < 0 ? 0 : Math.min(i + 1, list.length - 1))
      : i - 1;
    if (next < 0) return root.current?.querySelector<HTMLElement>("input")?.focus();
    list[next].focus();
    list[next].scrollIntoView({ block: "nearest" });
  };

  return (
    <div ref={root} onKeyDown={onKeyDown} className="flex flex-col gap-1 p-1">
      {withSearch && (
        <label className="flex h-8 items-center gap-2 rounded border border-[color:var(--line-1)] bg-surface-2 px-2.5 text-fg-3 focus-within:border-acento max-[949px]:h-10">
          <Search className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
          <input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder={`Buscar ${label.toLowerCase()}`}
            aria-label={`Buscar ${label.toLowerCase()}`}
            className="min-w-0 flex-1 bg-transparent text-xs text-fg-1 outline-none placeholder:text-fg-3"
          />
        </label>
      )}
      {props.multiple && filtered.length > 0 && (
        <button
          type="button"
          onClick={toggleAll}
          className="flex h-8 items-center gap-2 rounded px-2.5 text-xs font-medium text-acento-texto hover:bg-surface-3 max-[949px]:h-10"
        >
          <Mark checked={all} partial={some} />
          {t ? "Selecionar resultados" : "Selecionar todos"}
        </button>
      )}
      <div role="listbox" aria-multiselectable={props.multiple || undefined} aria-label={label} className="flex max-h-64 flex-col overflow-y-auto max-[949px]:max-h-none">
        {filtered.length === 0 ? (
          <p className="helper px-2.5 py-3 text-center">{empty}</p>
        ) : (
          filtered.map((o, i) =>
            props.multiple ? (
              // Multiple: the row (role=none, so the option keeps its role without nested interactive children) checks/unchecks; "Only" checks just this item and
              // unchecks the rest. Shown on row hover/focus; always on mobile (no hover).
              <motion.div
                key={o.value}
                {...option(i)}
                role="none"
                className="group/option flex h-8 shrink-0 items-center rounded text-xs text-fg-1 focus-within:bg-surface-3 hover:bg-surface-3 max-[949px]:h-10"
              >
                <button
                  type="button"
                  role="option"
                  aria-selected={isChecked(o.value)}
                  onClick={() => toggle(o.value)}
                  className="flex h-full min-w-0 flex-1 items-center gap-2 pl-2.5 pr-1 text-left focus-visible:outline-none"
                >
                  <Mark checked={isChecked(o.value)} />
                  {o.color && <Dot color={o.color} />}
                  <span className="min-w-0 flex-1 truncate">{o.label ?? o.value}</span>
                </button>
                <button
                  type="button"
                  onClick={() => commit([o.value])}
                  aria-label={`Somente ${o.label ?? o.value}`}
                  className="hidden h-full shrink-0 items-center px-1.5 text-2xs font-medium text-acento-texto hover:underline focus-visible:flex focus-visible:outline-none group-focus-within/option:flex group-hover/option:flex max-[949px]:flex"
                >
                  Somente
                </button>
                <span className="mono min-w-6 shrink-0 pr-2.5 text-right text-2xs text-fg-2 box-content">{o.count}</span>
              </motion.div>
            ) : (
              <motion.button
                key={o.value}
                {...option(i)}
                type="button"
                role="option"
                aria-selected={isChecked(o.value)}
                onClick={() => toggle(o.value)}
                className={`flex h-8 shrink-0 items-center gap-2 rounded px-2.5 text-xs text-fg-1 hover:bg-surface-3 focus-visible:bg-surface-3 focus-visible:outline-none max-[949px]:h-10 ${
                  isChecked(o.value) ? "font-medium" : ""
                }`}
              >
                {o.color && <Dot color={o.color} />}
                <span className="min-w-0 flex-1 truncate text-left">{o.label ?? o.value}</span>
                {o.count !== undefined && <span className="mono text-2xs text-fg-2">{o.count}</span>}
                {isChecked(o.value) && <Check className="h-3.5 w-3.5 text-acento-texto" strokeWidth={2} />}
              </motion.button>
            ),
          )
        )}
      </div>
    </div>
  );
}

export type FilterTriggerProps = {
  icon?: LucideIcon;
  label: ReactNode;
  /** Badge with the number of chosen values (0/undefined = no badge). */
  count?: number;
  active: boolean;
  open?: boolean;
  onClick: () => void;
  /** Screen-reader text when the label is hidden (e.g. icon only on narrow screens). */
  ariaLabel?: string;
  /** Hides the label below 1366px (a crowded bar). */
  compact?: boolean;
};

/** Filter-bar button: icon, label, badge and chevron. */
export function FilterTrigger({ icon: Icon, label, count, active, open, onClick, ariaLabel, compact }: FilterTriggerProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-label={ariaLabel}
      className={`inline-flex h-8 shrink-0 items-center gap-2 whitespace-nowrap px-3 text-xs transition-colors duration-120 focus-visible:shadow-focus focus-visible:outline-none ${filterMaterial(active)} ${
        open ? "shadow-focus" : ""
      }`}
    >
      {Icon && <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />}
      <span className={compact ? "max-[1365px]:hidden" : undefined}>{label}</span>
      {!!count && (
        <span className="mono inline-grid h-4 min-w-4 place-items-center rounded-full bg-acento px-1 text-2xs font-semibold text-acento-sobre">
          {count}
        </span>
      )}
      <ChevronDown className={`h-3.5 w-3.5 shrink-0 opacity-60 transition-transform duration-200 ease-ds ${open ? "rotate-180" : ""}`} strokeWidth={1.5} />
    </button>
  );
}

export type FilterSelectProps = Selection & { icon?: LucideIcon; width?: "w-56" | "w-64" | "w-72"; align?: "left" | "right" };

/** List filter with a popover (desktop). On mobile, render `FilterSelectPanel` directly inside a drawer. */
export function FilterSelect(props: FilterSelectProps) {
  const [open, setOpen] = useState(false);
  const { icon, width = "w-64", align, ...selection } = props;
  const count = selection.multiple ? selection.value.length : 0;
  const active = selectedCount(selection) > 0;
  const chosen =
    !selection.multiple && selection.value !== null
      ? selection.options.find((o) => o.value === selection.value)?.label ?? selection.value
      : null;

  return (
    <Popover
      open={open}
      onClose={() => setOpen(false)}
      align={align}
      trigger={
        <FilterTrigger icon={icon} label={chosen ?? selection.label} count={count} active={active} open={open} onClick={() => setOpen((a) => !a)} />
      }
    >
      <div className={width}>
        <FilterSelectPanel {...selection} onPick={() => setOpen(false)} />
      </div>
    </Popover>
  );
}
