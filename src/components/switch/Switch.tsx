import { TRACK_BY_COLOR, type SwitchColor } from "./switchColors";
import { cn } from "@/lib/utils";

export type { SwitchColor };

export type SwitchProps = {
  checked: boolean;
  /** Without it (or with `locked`) the switch only displays the state. */
  onChange?: (checked: boolean) => void;
  /** Name read by screen readers (e.g. "Notifications for Alex Kim"). */
  label: string;
  /** Theme accent (default), green, blue or amber. */
  color?: SwitchColor;
  disabled?: boolean;
  /**
   * Shows the state in full color but does not change it (someone else owns the
   * setting). Unlike `disabled`, it does not fade: the state must stay readable.
   */
  locked?: boolean;
};

/**
 * On/off switch. The track is a sliding gradient (color to muted) and the knob
 * travels with it. A plain `<button role="switch">`: Space/Enter and focus work
 * without extra dependencies. The touch area grows past 40px (via `before:`)
 * without changing the visible size.
 */
export function Switch({ checked, onChange, label, color = "accent", disabled, locked }: SwitchProps) {
  const frozen = locked || !onChange;
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      aria-disabled={frozen || undefined}
      disabled={disabled}
      onClick={() => {
        if (!frozen && onChange) onChange(!checked);
      }}
      className={cn(
        "relative inline-flex h-4 w-9 shrink-0 items-center rounded-full bg-[length:100px_100%] bg-no-repeat p-px shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06),inset_0_1.5px_2px_rgba(0,0,0,0.12)] transition-[background-position] duration-150 [transition-timing-function:cubic-bezier(.26,.75,.38,.45)] [--switch-muted:color-mix(in_srgb,var(--fg-3)_45%,transparent)] [background-image:linear-gradient(to_right,var(--switch-color)_35%,var(--switch-muted)_65%)] before:absolute before:-inset-3 before:content-[''] focus-visible:shadow-focus focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
        frozen ? "cursor-not-allowed" : "cursor-pointer",
        checked ? "[background-position-x:0%]" : "[background-position-x:100%]",
        TRACK_BY_COLOR[color],
      )}
    >
      <span
        aria-hidden
        className={cn(
          "pointer-events-none h-3.5 w-5 rounded-full bg-white shadow-[0_0_1px_1px_rgba(0,0,0,0.08),0_1px_1px_rgba(0,0,0,0.12),1px_2px_4px_-1px_rgba(0,0,0,0.18)] transition-transform duration-150 [transition-timing-function:cubic-bezier(.26,.75,.38,.45)] motion-reduce:transition-none",
          checked ? "translate-x-3.5" : "translate-x-0",
        )}
      />
    </button>
  );
}
