import { useRef, type KeyboardEvent } from "react";
import type { LucideIcon } from "lucide-react";
import { Tooltip } from "@/components/tooltip/Tooltip";

export type TabOption<T extends string> = {
  id: T;
  label: string;
  icon?: LucideIcon;
  /** Badge beside the label (e.g. "12"). */
  count?: string;
};

export type TabsProps<T extends string> = {
  options: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Group name for screen readers (e.g. "Dashboard view"). */
  label: string;
  size?: "sm" | "md" | "lg";
  /**
   * On top of a tinted highlight strip (e.g. a welcome banner): inactive tabs
   * use fg-1 so contrast stays above 4.5:1; the active one is told apart by
   * its underline and weight.
   */
  onHighlight?: boolean;
  /**
   * "vertical" = an icon rail, like a collapsed sidebar: icon only, the name
   * in a tooltip. Desktop only; on mobile use the horizontal strip.
   */
  orientation?: "horizontal" | "vertical";
  /** Vertical: which side of the screen the rail sits on; the tooltip opens toward the content. */
  side?: "left" | "right";
  className?: string;
};

const SIZE = {
  sm: "px-2.5 py-1.5 text-xs",
  md: "px-3 py-2 text-sm",
  lg: "px-3.5 py-2.5 text-base",
} as const;

/**
 * Tabs with an underline on the active one, in the theme accent. When the
 * strip is wider than its parent (small phones) it scrolls sideways; the focus
 * ring is inset so the scroll box does not clip it. Arrow keys
 * left/right move between tabs (up/down on the vertical rail), per the WAI-ARIA
 * tabs pattern. The vertical rail is a glass card with icons; the active one
 * is painted in the accent.
 */
export function Tabs<T extends string>({
  options,
  value,
  onChange,
  label,
  size = "md",
  onHighlight,
  orientation = "horizontal",
  side = "right",
  className = "",
}: TabsProps<T>) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const vertical = orientation === "vertical";

  const onKey = (e: KeyboardEvent, i: number) => {
    const [previous, next] = vertical ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"];
    const step = e.key === next ? 1 : e.key === previous ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const target = (i + step + options.length) % options.length;
    onChange(options[target].id);
    buttons.current[target]?.focus();
  };

  if (vertical) {
    return (
      <div
        role="tablist"
        aria-label={label}
        aria-orientation="vertical"
        className={`flex flex-col items-center gap-1 rounded-md border border-[color:var(--glass-border)] bg-glass p-1 shadow-glass [backdrop-filter:var(--glass-blur)] ${className}`}
      >
        {options.map((o, i) => {
          const active = o.id === value;
          const Icon = o.icon;
          return (
            <Tooltip key={o.id} text={o.label} side={side === "right" ? "left" : "right"}>
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={o.label}
                tabIndex={active ? 0 : -1}
                onClick={() => onChange(o.id)}
                onKeyDown={(e) => onKey(e, i)}
                className={`relative grid h-10 w-10 place-items-center rounded transition-colors duration-120 ease-ds focus-visible:shadow-focus focus-visible:outline-none ${
                  active ? "bg-acento-soft text-acento-texto" : "text-fg-3 hover:bg-[color:var(--line-1)] hover:text-fg-1"
                }`}
              >
                {Icon ? <Icon className="h-4 w-4" strokeWidth={1.5} /> : <span className="text-xs font-semibold">{o.label.slice(0, 2)}</span>}
                {/* A number does not fit on the rail: the count becomes a dot in the corner. */}
                {o.count && <span aria-hidden className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-acento" />}
              </button>
            </Tooltip>
          );
        })}
      </div>
    );
  }

  return (
    <div role="tablist" aria-label={label} className={`flex items-center gap-2 overflow-x-auto overflow-y-hidden shadow-[inset_0_-1px_0_var(--line-1)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`}>
      {options.map((o, i) => {
        const active = o.id === value;
        const Icon = o.icon;
        return (
          <button
            key={o.id}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(o.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={`relative inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-sm font-medium leading-none transition-colors duration-120 ease-ds after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-t-sm after:content-[''] hover:bg-[color:var(--line-1)] hover:text-fg-1 focus-visible:shadow-[inset_0_0_0_2px_var(--accent-color)] focus-visible:outline-none max-[949px]:min-h-10 max-[949px]:min-w-10 ${SIZE[size]} ${
              active ? "font-semibold text-fg-1 after:bg-acento" : onHighlight ? "text-fg-1" : "text-fg-3"
            }`}
          >
            {Icon && <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />}
            {o.label}
            {o.count && (
              <span
                className={`mono inline-grid h-4 min-w-[1.125rem] place-items-center rounded-full px-1 text-2xs font-semibold ${
                  active ? "bg-acento-soft text-acento-texto" : "bg-surface-3 text-fg-2"
                }`}
              >
                {o.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
