import type { KeyboardEvent } from "react";
import { Check, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { COLUMN_CLASS, typePickerColumns } from "./typePickerColumns";

/** With `icon`: a tile with the drawing and the name below. With `preview`: small name on top and the number below. */
export type TypeOption<T extends string> = { id: T; label: string; icon?: LucideIcon; preview?: string };

export interface TypePickerProps<T extends string> {
  title: string;
  options: TypeOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

// Choice by tiles (like the chart-type picker of spreadsheet apps: big icon +
// name below). The selected tile gets the accent border and background, icon
// and name in accent-text, and a check in the corner. Keyboard: radio group
// (Tab enters, arrows move and choose, space chooses). Preview variant (for Total or %): each tile
// shows the number the card will display. Tiles fill the full width: one
// column per option, up to 3 (with preview, up to 2) - typePickerColumns.ts.
export function TypePicker<T extends string>({ title, options, value, onChange }: TypePickerProps<T>) {
  const columns = typePickerColumns(options.length, options.some((o) => o.preview !== undefined));
  // Radio group keyboard: one tab stop (the chosen tile); arrows move AND choose.
  const tabStop = options.some((o) => o.id === value) ? value : options[0]?.id;
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step || options.length === 0) return;
    e.preventDefault();
    const from = Math.max(0, options.findIndex((o) => o.id === value));
    const next = options[(from + step + options.length) % options.length];
    onChange(next.id);
    e.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]')[options.indexOf(next)]?.focus();
  };
  return (
    <div className="flex flex-col gap-1">
      <span className="label-micro px-1">{title}</span>
      <div
        role="radiogroup"
        aria-label={title}
        onKeyDown={onKeyDown}
        className={cn("grid gap-2", COLUMN_CLASS[columns])}
      >
        {options.map((o) => {
          const active = o.id === value;
          const Icon = o.icon;
          const withPreview = o.preview !== undefined;
          return (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={active}
              tabIndex={o.id === tabStop ? 0 : -1}
              onClick={() => onChange(o.id)}
              className={cn(
                "relative flex flex-col rounded-md border pb-2 text-xs transition-colors duration-120 ease-ds focus-visible:shadow-focus focus-visible:outline-none",
                withPreview ? "items-start gap-0.5 px-3 pt-2 text-left" : "items-center gap-1.5 px-2 pt-3",
                active
                  ? "border-[color:var(--accent-color)] bg-acento-soft font-medium text-acento-texto"
                  : "border-[color:var(--line-2)] text-fg-2 hover:bg-[color:var(--line-1)] hover:text-fg-1",
              )}
            >
              {active && (
                <span
                  aria-hidden
                  className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-acento text-acento-sobre"
                >
                  <Check className="h-3 w-3" strokeWidth={2.5} />
                </span>
              )}
              {withPreview ? (
                <>
                  <span className="pr-4">{o.label}</span>
                  <span className={cn("mono text-lg font-semibold leading-tight", active ? "text-acento-texto" : "text-fg-1")}>
                    {o.preview}
                  </span>
                </>
              ) : (
                <>
                  {Icon && <Icon aria-hidden className="h-7 w-7" strokeWidth={1.5} />}
                  {o.label}
                </>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
