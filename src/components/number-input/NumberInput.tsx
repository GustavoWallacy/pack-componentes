import { useEffect, useState } from "react";
import { Minus, Plus } from "lucide-react";

export type NumberInputProps = {
  value: number;
  /** Called on confirm: -/+, arrow keys, Enter or blur; never on every keystroke. */
  onChange: (value: number) => void;
  /** Name read by screen readers (e.g. "Discount"). */
  label: string;
  min?: number;
  max?: number;
  step?: number;
  /** Text after the number, inside the pill (e.g. "%"). */
  suffix?: string;
  disabled?: boolean;
  /** "long" = wide number field (7+ digits); default "short" (up to ~3 digits, like a %). */
  width?: "short" | "long";
};

const FIELD_WIDTH = { short: "w-9", long: "w-20" } as const;

// pt-BR display: 1250000 -> "1.250.000". Typing strips the dots; they come back on confirm.
const fmt = (n: number) => n.toLocaleString("pt-BR", { maximumFractionDigits: 0 });
const parse = (t: string) => Number(t.replace(/\./g, ""));

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * Pill-shaped number field ("Pill Number Field" pattern): text input with a
 * numeric keypad hint, -/+ buttons and up/down arrow keys. The value only
 * bubbles up on confirm, so a consumer that saves to a server does not fire one
 * request per keystroke. 44px touch area on mobile (via `before:`).
 */
export function NumberInput({ value, onChange, label, min = 0, max = 100, step = 1, suffix, disabled, width = "short" }: NumberInputProps) {
  const [text, setText] = useState(fmt(value));
  useEffect(() => setText(fmt(value)), [value]);

  const confirm = (v: number) => {
    const next = clamp(Number.isFinite(v) ? v : value, min, max);
    setText(fmt(next));
    if (next !== value) onChange(next);
  };

  const button =
    "relative inline-flex h-full w-8 shrink-0 items-center justify-center text-fg-2 transition-colors duration-120 ease-ds hover:bg-surface-3 hover:text-fg-1 focus-visible:shadow-focus focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 max-[949px]:before:absolute max-[949px]:before:-inset-y-2 max-[949px]:before:inset-x-0 max-[949px]:before:content-['']";

  return (
    <div
      className={`inline-flex h-8 items-stretch overflow-hidden rounded-full border bg-surface-4 focus-within:border-[color:var(--accent-color)] ${disabled ? "opacity-50" : ""}`}
    >
      <button type="button" aria-label={`Diminuir ${label}`} disabled={disabled || value <= min} onClick={() => confirm(value - step)} className={button}>
        <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
      <span className="flex items-center gap-0.5 px-1">
        <input
          type="text"
          inputMode="numeric"
          aria-label={label}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          role="spinbutton"
          disabled={disabled}
          value={text}
          onChange={(e) => setText(e.target.value.replace(/[^\d-]/g, ""))}
          onBlur={() => confirm(parse(text))}
          onKeyDown={(e) => {
            if (e.key === "Enter") confirm(parse(text));
            if (e.key === "ArrowUp") {
              e.preventDefault();
              confirm(value + step);
            }
            if (e.key === "ArrowDown") {
              e.preventDefault();
              confirm(value - step);
            }
          }}
          className={`mono ${FIELD_WIDTH[width]} bg-transparent text-center text-sm text-fg-1 outline-none`}
        />
        {suffix && <span className="text-sm text-fg-3">{suffix}</span>}
      </span>
      <button type="button" aria-label={`Aumentar ${label}`} disabled={disabled || value >= max} onClick={() => confirm(value + step)} className={button}>
        <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
    </div>
  );
}
