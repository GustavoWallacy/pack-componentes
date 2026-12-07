import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { Popover } from "@/components/dropdown/Popover";
import { ScrollIntoView } from "@/components/dropdown/ScrollIntoView";
import { Calendar } from "./DateRangePicker";
import { fullDate } from "./dateRange";

export type DatePickerProps = {
  /** Field name, inside the box, above the value (e.g. "Due date"). */
  label: string;
  /** ISO yyyy-MM-dd (never a Date object). */
  value: string | null;
  /** Today in ISO: marks the day and is where the calendar opens when there is no value. */
  today: string;
  onChange: (iso: string) => void;
  /** Text shown with no value. */
  empty?: string;
};

/**
 * Single-date field: the same calendar as `DateRangePicker` in single-day mode
 * (one click picks and closes), inside the same box as `Select` (name inside,
 * above the value). Never the browser's native date input: it follows the
 * browser language.
 */
export function DatePicker({ label, value, today, onChange, empty = "Escolher data" }: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const base = value ?? today;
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
          aria-label={`${label}: ${value ? fullDate(value) : empty}`}
          onClick={() => setOpen(!open)}
          className={`flex w-full min-w-0 flex-col items-start gap-1 rounded border border-[color:var(--line-1)] bg-surface-2 px-3 py-2 text-left transition-colors duration-120 hover:border-[color:var(--line-2)] focus-visible:shadow-focus focus-visible:outline-none ${
            open ? "border-acento shadow-focus" : ""
          }`}
        >
          <span className="label-micro">{label}</span>
          <span className="flex w-full min-w-0 items-center justify-between gap-2">
            <span className={`mono truncate text-sm font-medium ${value ? "text-fg-1" : "text-fg-3"}`}>{value ? fullDate(value) : empty}</span>
            <CalendarDays aria-hidden className="h-3.5 w-3.5 shrink-0 text-fg-3" strokeWidth={1.5} />
          </span>
        </button>
      }
    >
      <ScrollIntoView>
        <Calendar
          key={base}
          single
          unset={!value}
          value={{ from: base, to: base }}
          today={today}
          onApply={(r) => {
            onChange(r.from);
            setOpen(false);
          }}
        />
      </ScrollIntoView>
    </Popover>
  );
}
