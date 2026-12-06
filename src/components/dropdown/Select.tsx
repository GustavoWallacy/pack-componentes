import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { Popover } from "./Popover";
import { FilterSelectPanel } from "./FilterSelect";

export type SelectProps = {
  /** Field name, inside the box, above the value (e.g. "Status"). */
  label: string;
  value: string | null;
  /** Text shown with no value (e.g. "Assign owner"), in fg-3. */
  empty: string;
  /** Before the value (e.g. a tone dot or an avatar). */
  icon?: ReactNode;
  options: readonly string[];
  /** Without it the field is read-only: no chevron, no menu. */
  onSelect?: (v: string) => void;
  /** Text for an empty list (e.g. "No one online."). */
  noOptions?: string;
};

/**
 * Single-choice field with the field name INSIDE the box, above the value.
 * Fills the parent width. The list is an `FilterSelectPanel` inside a `Popover`
 * (default dropdown animation); clicking the selected option does not clear it.
 */
export function Select({ label, value, empty, icon, options, onSelect, noOptions }: SelectProps) {
  const [open, setOpen] = useState(false);
  const body = (
    <>
      <span className="label-micro">{label}</span>
      <span className="flex w-full min-w-0 items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-1.5">
          {icon}
          <span className={`truncate text-sm font-medium ${value ? "text-fg-1" : "text-fg-3"}`}>{value ?? empty}</span>
        </span>
        {onSelect && (
          <ChevronDown
            aria-hidden
            className={`h-3.5 w-3.5 shrink-0 text-fg-3 transition-transform duration-200 ease-ds ${open ? "rotate-180" : ""}`}
            strokeWidth={1.5}
          />
        )}
      </span>
    </>
  );
  const box = "flex w-full min-w-0 flex-col items-start gap-1 rounded border border-[color:var(--line-1)] bg-surface-2 px-3 py-2 text-left";

  if (!onSelect) return <div className={box}>{body}</div>;
  return (
    <Popover
      open={open}
      onClose={() => setOpen(false)}
      align="left"
      fullWidth
      trigger={
        <button
          type="button"
          aria-expanded={open}
          aria-label={`${label}: ${value ?? empty}`}
          onClick={() => setOpen(!open)}
          className={`${box} transition-colors duration-120 hover:border-[color:var(--line-2)] focus-visible:shadow-focus focus-visible:outline-none ${
            open ? "border-acento shadow-focus" : ""
          }`}
        >
          {body}
        </button>
      }
    >
      {/* On mobile FilterSelectPanel does not cap its height (it was made for a drawer): here the box caps and scrolls. */}
      <div className="w-56 max-[949px]:max-h-80 max-[949px]:overflow-y-auto">
        <FilterSelectPanel
          label={label}
          options={options.map((o) => ({ value: o }))}
          value={value}
          onChange={(v) => v && onSelect(v)}
          onPick={() => setOpen(false)}
          empty={noOptions}
        />
      </div>
    </Popover>
  );
}
