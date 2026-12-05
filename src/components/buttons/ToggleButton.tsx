import { forwardRef, type ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import { CHIP_BASE, CHIP_SQUARE, TOUCHABLE, CHIP_TONE } from "@/components/badges/chipStyles";
import { cn } from "@/lib/utils";

export type ToggleButtonProps = {
  icon?: LucideIcon;
  /** Button text; with `iconOnly` it only goes into aria-label (wrap in a Tooltip to show it). */
  label: string;
  /** Icon only, a square the size of `IconButton`. */
  iconOnly?: boolean;
  pressed: boolean;
  onToggle: (pressed: boolean) => void;
};

/** Everything else goes to the button, so a Tooltip (Radix, asChild) can pass its ref and events. */
type ButtonRest = Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ToggleButtonProps | "children" | "type">;

/**
 * Two-state toolbar button. Same size as the chips; when on, it takes the theme
 * accent. `aria-pressed` tells screen readers the state. `iconOnly` keeps the
 * same outline as the chips so toolbar buttons line up.
 */
export const ToggleButton = forwardRef<HTMLButtonElement, ToggleButtonProps & ButtonRest>(function ToggleButton(
  { icon: Icon, label, iconOnly = false, pressed, onToggle, className, ...rest },
  ref,
) {
  const shape = iconOnly ? CHIP_SQUARE : CHIP_BASE;
  const off = iconOnly ? `${CHIP_TONE.neutral} hover:bg-[color:var(--line-1)]` : CHIP_TONE.neutral;
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={pressed}
      aria-label={iconOnly ? label : undefined}
      {...rest}
      onClick={(e) => {
        rest.onClick?.(e);
        onToggle(!pressed);
      }}
      className={cn(shape, TOUCHABLE, pressed ? "border-acento bg-acento-soft font-medium text-acento-texto" : off, className)}
    >
      {Icon && <Icon aria-hidden className={iconOnly ? "h-4 w-4" : "h-3.5 w-3.5"} strokeWidth={1.5} />}
      {!iconOnly && label}
    </button>
  );
});
