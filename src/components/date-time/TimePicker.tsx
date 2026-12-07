import { useEffect, useId, useRef, useState } from "react";
import { Clock } from "lucide-react";
import { Popover } from "@/components/dropdown/Popover";
import { ScrollIntoView } from "@/components/dropdown/ScrollIntoView";
import { addMinutes, parseTime, snapToGrid, stepInGrid, type TimeGrid } from "./time";
import { TimeWheel } from "./TimeWheel";

export type TimePickerProps = {
  /** Field name, inside the box, above the value (e.g. "Start time"). */
  label: string;
  /** "HH:mm" (24 h). */
  value: string | null;
  onChange: (hhmm: string) => void;
  /**
   * Only these times (e.g. hours 9-23, minutes 0 and 30): the wheel shows just
   * them and typed text snaps to the nearest. Without it, any time of day.
   */
  grid?: TimeGrid;
  /** Placeholder with no value. */
  empty?: string;
};

/**
 * Time field: TYPEABLE ("930", "14:30", "2:30 pm"; applies on Enter or blur;
 * text that is not a time reverts to the previous value; arrow keys step
 * through the grid, or by 5 minutes) plus an iPhone-style WHEEL (`TimeWheel`)
 * that opens when you click ANY part of the field (the clock also toggles it).
 */
export function TimePicker({ label, value, onChange, grid, empty = "--:--" }: TimePickerProps) {
  const id = useId();
  const [text, setText] = useState(value ?? "");
  const [open, setOpen] = useState(false);
  // While the Popover closes it hands focus back to the input; that focus must not reopen it.
  const closing = useRef(false);
  const wrap = useRef<HTMLDivElement>(null);
  const close = () => {
    closing.current = true;
    setOpen(false);
    window.setTimeout(() => (closing.current = false), 0);
  };
  // Value changed from outside (wheel, shortcut): the text follows.
  useEffect(() => setText(value ?? ""), [value]);

  const read = (t: string) => {
    const parsed = parseTime(t);
    return parsed && grid ? snapToGrid(parsed, grid) : parsed;
  };
  const confirm = () => {
    const parsed = read(text);
    if (parsed) {
      setText(parsed);
      if (parsed !== value) onChange(parsed);
    } else setText(value ?? "");
  };
  const step = (delta: 1 | -1) => {
    const base = read(text) ?? value;
    const next = grid ? stepInGrid(base, delta, grid) : addMinutes(base, delta * 5);
    setText(next);
    onChange(next);
  };

  return (
    // Tabbing out of the field (to a neighbour) closes the wheel; focus moving between the input and the wheel does not.
    <div
      ref={wrap}
      className="contents"
      onBlur={(e) => {
        const next = e.relatedTarget as Node | null;
        if (open && next && !wrap.current?.contains(next)) setOpen(false);
      }}
    >
      <Popover
        open={open}
        onClose={close}
        align="left"
        fullWidth
        trigger={
          // The whole field is the trigger: a click anywhere opens the wheel and a
          // click inside does not count as "outside" (the box stays open).
          <div
            onClick={() => setOpen(true)}
            className={`flex w-full min-w-0 cursor-text flex-col items-start gap-1 rounded border bg-surface-2 px-3 py-2 transition-colors duration-120 focus-within:border-acento focus-within:shadow-focus hover:border-[color:var(--line-2)] ${
              open ? "border-acento shadow-focus" : "border-[color:var(--line-1)]"
            }`}
          >
            <label htmlFor={id} className="label-micro">
              {label}
            </label>
            <span className="flex w-full min-w-0 items-center justify-between gap-2">
              <input
                id={id}
                type="text"
                role="combobox"
                aria-expanded={open}
                aria-haspopup="dialog"
                inputMode="numeric"
                autoComplete="off"
                placeholder={empty}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onFocus={() => !closing.current && setOpen(true)}
                onBlur={confirm}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    confirm();
                    setOpen(false);
                  } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                    e.preventDefault();
                    step(e.key === "ArrowUp" ? 1 : -1);
                  }
                }}
                className="mono w-full min-w-0 bg-transparent text-sm font-medium text-fg-1 outline-none placeholder:text-fg-3"
              />
              <button
                type="button"
                tabIndex={-1}
                aria-label={open ? "Fechar o seletor de hora" : "Escolher a hora no seletor"}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen(!open);
                }}
                className="relative -my-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-fg-3 transition-colors duration-120 hover:bg-[color:var(--line-1)] hover:text-fg-1 focus-visible:shadow-focus focus-visible:outline-none before:absolute before:-inset-2 before:content-['']"
              >
                <Clock aria-hidden className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </span>
          </div>
        }
      >
        <ScrollIntoView>
          <TimeWheel value={read(text) ?? value} onChange={onChange} grid={grid} />
        </ScrollIntoView>
      </Popover>
    </div>
  );
}
