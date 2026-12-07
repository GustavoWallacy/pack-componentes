import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useDropdownAnimation } from "./dropdownAnimation";

// If the app has a fixed left rail that sits ON TOP of the content, a box that
// would cross it flips to the other side. Set this to the rail width (px), or
// 0 if you have none. On the right side the viewport edge is the limit.
const LEFT_LIMIT = 8;
const RIGHT_MARGIN = 8;

export type PopoverProps = {
  open: boolean;
  onClose: () => void;
  /** The trigger (button): the box opens right below it. */
  trigger: ReactNode;
  /** Side of the trigger the box aligns to. */
  align?: "left" | "right";
  /**
   * The wrapper takes the full width of its parent (form fields). By default it
   * hugs the trigger, so `align="right"` lines the box up with the trigger's
   * right edge instead of the far side of the row.
   */
  fullWidth?: boolean;
  children: ReactNode;
};

/**
 * Floating box for dropdown-style controls (menus, calendars): raised surface,
 * thin border, large shadow, control radius. Closes on outside click and Esc.
 * Opens and closes with the default dropdown animation, growing from the
 * trigger corner. Desktop-oriented; on mobile, render the same content inside
 * a drawer instead.
 */
export function Popover({ open, onClose, trigger, align = "right", fullWidth = false, children }: PopoverProps) {
  const root = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const boxEl = useRef<HTMLDivElement>(null);
  const { box } = useDropdownAnimation();
  const [side, setSide] = useState(align);

  // On each open (or alignment change) go back to the requested side; if it does
  // not fit, flip ONCE to the other side, but only when the other side fits
  // (never back: no flip-flopping on narrow screens). If neither side fits
  // (a wide box on a phone), the box is nudged inside the viewport.
  useLayoutEffect(() => setSide(align), [align, open]);
  useLayoutEffect(() => {
    const el = boxEl.current;
    const trigger = root.current?.getBoundingClientRect();
    const w = content.current?.offsetWidth; // offsetWidth: unaffected by the entrance scale
    if (!open || !el || !trigger || !w) return;
    el.style.left = "";
    el.style.right = "";
    const max = document.documentElement.clientWidth - RIGHT_MARGIN; // clientWidth: innerWidth grows when the page overflows on mobile
    const leftOf = (s: "left" | "right") => (s === "right" ? trigger.right - w : trigger.left);
    if (side === align) {
      const other = align === "right" ? "left" : "right";
      const overflows = align === "right" ? leftOf(align) < LEFT_LIMIT : leftOf(align) + w > max;
      const otherFits = leftOf(other) >= LEFT_LIMIT && leftOf(other) + w <= max;
      if (overflows && otherFits) return setSide(other);
    }
    let shift = 0;
    if (leftOf(side) + w > max) shift = max - (leftOf(side) + w);
    if (leftOf(side) + shift < LEFT_LIMIT) shift = LEFT_LIMIT - leftOf(side);
    if (shift) {
      if (side === "left") el.style.left = `${shift}px`;
      else el.style.right = `${-shift}px`;
    }
  }, [open, align, side]);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) onClose();
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      onClose();
      // Focus was inside the box (about to unmount): hand it back to the trigger.
      const active = document.activeElement;
      if (active === document.body || (active && boxEl.current?.contains(active))) {
        root.current?.querySelector<HTMLElement>("button, input, [tabindex]:not([tabindex='-1'])")?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", esc);
    };
  }, [open, onClose]);

  return (
    <div ref={root} className={fullWidth ? "relative w-full" : "relative w-fit max-w-full"}>
      {trigger}
      <AnimatePresence>
        {open && (
          <motion.div
            key="box"
            ref={boxEl}
            {...box}
            className={`absolute top-full z-30 mt-1.5 rounded border border-[color:var(--line-1)] bg-surface-4 shadow-lg ${
              side === "right" ? "right-0 origin-top-right" : "left-0 origin-top-left"
            }`}
          >
            {/* The ref lives here, not on the direct child of AnimatePresence. */}
            <div ref={content}>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
