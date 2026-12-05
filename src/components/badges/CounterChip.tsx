import { Fragment, forwardRef, type HTMLAttributes, type ReactNode, type Ref } from "react";
import { ChevronDown } from "lucide-react";
import { CHIP_BASE, CHIP_DOT, CHIP_TONE, TOUCHABLE, type ChipTone } from "./chipStyles";

export type CounterItem = {
  id: string;
  label: ReactNode;
  /** On mobile (<950px), in place of the label; `null` leaves just the number. */
  shortLabel?: ReactNode;
  value: ReactNode;
  /** Dot color; without it, neutral. */
  tone?: ChipTone;
  /** The dot pulses (e.g. "Online" with someone online, "Pending" with any pending). */
  live?: boolean;
};

export type CounterChipProps = {
  /** One item = one number; several = a single strip separated by thin lines (e.g. Pending | Review | Done). */
  items: CounterItem[];
  /** With it the chip becomes a button that opens a box: chevron and aria-expanded. */
  onPress?: () => void;
  open?: boolean;
  /** Screen-reader text when the chip summarizes the numbers. */
  ariaLabel?: string;
};

/** Everything else goes to the element, so a Tooltip (Radix, asChild) can pass its ref and events. */
type ElementRest = Omit<HTMLAttributes<HTMLElement>, keyof CounterChipProps | "children">;

function Dot({ tone, live }: { tone: ChipTone; live?: boolean }) {
  return (
    <span aria-hidden className="relative flex h-2 w-2 shrink-0">
      {live && <span className={`absolute inline-flex h-full w-full rounded-full opacity-60 motion-safe:animate-ping ${CHIP_DOT[tone]}`} />}
      <span className={`relative inline-flex h-2 w-2 rounded-full ${CHIP_DOT[tone]}`} />
    </span>
  );
}

/**
 * Toolbar number chip ("status dot" pattern): a neutral chip where each number
 * has a dot in its state tone, pulsing when it asks for attention (`live`),
 * with items separated by a thin line. Without `onPress` it is read-only; with
 * it, a button with a chevron (opens a box). `onPress` is a named prop rather
 * than the native one because a Tooltip forwards its own onClick, which must
 * not turn a read-only chip into a button.
 */
export const CounterChip = forwardRef<HTMLElement, CounterChipProps & ElementRest>(function CounterChip(
  { items, onPress, open, ariaLabel, className = "", ...rest },
  ref,
) {
  const content = items.map((item, i) => (
    <Fragment key={item.id}>
      {i > 0 && <span aria-hidden className="h-4 w-px shrink-0 bg-[color:var(--line-1)]" />}
      <span className="flex items-center gap-1.5">
        <Dot tone={item.tone ?? "neutral"} live={item.live} />
        <span className={item.shortLabel === undefined ? "" : "max-[949px]:hidden"}>{item.label}</span>
        {item.shortLabel != null && <span className="min-[950px]:hidden">{item.shortLabel}</span>}
        <span className="mono text-sm font-semibold text-fg-1">{item.value}</span>
      </span>
    </Fragment>
  ));

  if (!onPress) {
    return (
      <span
        ref={ref}
        role={ariaLabel ? "group" : undefined}
        aria-label={ariaLabel}
        {...rest}
        className={`${CHIP_BASE} ${CHIP_TONE.neutral} gap-3 ${className}`}
      >
        {content}
      </span>
    );
  }
  return (
    <button
      ref={ref as Ref<HTMLButtonElement>}
      type="button"
      aria-expanded={open}
      aria-label={ariaLabel}
      {...rest}
      onClick={(e) => {
        rest.onClick?.(e);
        onPress();
      }}
      className={`${CHIP_BASE} ${CHIP_TONE.neutral} ${TOUCHABLE} ${open ? "shadow-focus" : ""} ${className}`}
    >
      {content}
      <ChevronDown
        aria-hidden
        className={`h-3.5 w-3.5 opacity-60 transition-transform duration-200 ease-ds ${open ? "rotate-180" : ""}`}
        strokeWidth={1.5}
      />
    </button>
  );
});
