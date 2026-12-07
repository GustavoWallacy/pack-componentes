import * as Radix from "@radix-ui/react-tooltip";
import { useEffect, useRef, useState, type PointerEvent, type ReactElement, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { LONG_PRESS_MS, TOOLTIP_ARROW, TOOLTIP_DELAY_MS, TOOLTIP_MATERIAL } from "./tooltipStyles";

export type TooltipSide = "top" | "right" | "bottom" | "left";

export interface TooltipBaseProps {
  content: ReactNode;
  side?: TooltipSide;
  /** Arrow pointing at the trigger (short tooltip); the rich one has none. */
  arrow?: boolean;
  /** Spacing and width of the bubble. */
  className?: string;
  /**
   * On phones, one TAP opens and another closes (instead of the long press).
   * For a trigger that exists only to show the tooltip (a "?" help icon),
   * where the tap has no other action.
   */
  tapToToggle?: boolean;
  /** The trigger: a single element (it receives the Radix events through asChild). */
  children: ReactElement;
}

// After opening by long press, Radix closes on the "click" and "pointerleave"
// that lifting the finger fires: ignore them for this long.
const HOLD_AFTER_TOUCH_MS = 600;

// Base of the tooltips on top of Radix Tooltip: opens on hover and keyboard
// focus, closes on Esc, avoids the screen edge and renders in a portal on
// <body> - it is never hidden behind a card nor clipped by a scrolling column.
// On phones (no hover) it opens with a long press, or a single tap with
// `tapToToggle`. Used by Tooltip and RichTooltip; do not use it directly.
export function TooltipBase({
  content,
  side = "top",
  arrow = true,
  className,
  tapToToggle,
  children,
}: TooltipBaseProps) {
  const [open, setOpen] = useState(false);
  const timer = useRef<number>();
  const touchActive = useRef(false);
  const openedByTouchAt = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const release = () => {
    touchActive.current = false;
    window.clearTimeout(timer.current);
  };

  const press = (e: PointerEvent) => {
    if (e.pointerType !== "touch") return;
    if (tapToToggle) {
      // A tap toggles; the "click" of the same tap does not close it (HOLD_AFTER_TOUCH_MS).
      if (open) {
        openedByTouchAt.current = 0;
        setOpen(false);
      } else {
        openedByTouchAt.current = Date.now();
        setOpen(true);
      }
      return;
    }
    touchActive.current = true;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      openedByTouchAt.current = Date.now();
      setOpen(true);
    }, LONG_PRESS_MS);
  };

  const change = (next: boolean) => {
    if (!next && Date.now() - openedByTouchAt.current < HOLD_AFTER_TOUCH_MS) return;
    setOpen(next);
  };

  return (
    <Radix.Provider delayDuration={TOOLTIP_DELAY_MS}>
      <Radix.Root open={open} onOpenChange={change}>
        <Radix.Trigger
          asChild
          onPointerDown={press}
          onPointerUp={release}
          onPointerCancel={release}
          onContextMenu={(e) => touchActive.current && e.preventDefault()}
        >
          {children}
        </Radix.Trigger>
        <Radix.Portal>
          <Radix.Content
            side={side}
            sideOffset={arrow ? 6 : 8}
            collisionPadding={8}
            className={cn(
              // Never wider than the room Radix measured on that side (left/right tooltips on a phone).
              "z-[60] w-fit max-w-[min(18rem,var(--radix-tooltip-content-available-width))] text-balance text-sm",
              TOOLTIP_MATERIAL,
              "animate-[dica-entra_160ms_cubic-bezier(0.32,0.72,0,1)] motion-reduce:animate-none data-[side=top]:[--dica-dy:4px] data-[side=bottom]:[--dica-dy:-4px] data-[side=left]:[--dica-dx:4px] data-[side=right]:[--dica-dx:-4px]",
              className,
            )}
          >
            {content}
            {arrow && (
              <Radix.Arrow asChild>
                <span className={TOOLTIP_ARROW} />
              </Radix.Arrow>
            )}
          </Radix.Content>
        </Radix.Portal>
      </Radix.Root>
    </Radix.Provider>
  );
}
