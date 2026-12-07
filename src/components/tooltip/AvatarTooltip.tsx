import { useLayoutEffect, useRef, useState, type ReactElement, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { TOOLTIP_MATERIAL } from "./tooltipStyles";

export interface AvatarTooltipProps {
  name: string;
  /** Line under the name (e.g. "Online, available"). */
  description?: string;
  /** The photo/avatar: the wrapper around it is the trigger. */
  children: ReactElement;
}

const SPRING = { stiffness: 100, damping: 5 };
const MARGIN = 8;
const GAP = 8;
const ENTER = { type: "spring", stiffness: 260, damping: 10 } as const;

// Person tooltip: the bubble is born with a spring above the photo (below it when there is no room) and tilts /
// sways as the mouse moves over it; thin line in the theme accent color at the
// bottom. Rendered in a portal on <body> (position computed in `style`) so a
// scrolling column cannot clip it. With "reduce motion" on in the system, it
// does not tilt. Plain text -> Tooltip.
export function AvatarTooltip({ name, description, children }: AvatarTooltipProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [anchor, setAnchor] = useState<{ x: number; top: number; bottom: number } | null>(null);
  const x = useMotionValue(0);
  const rotate = useSpring(useTransform(x, [-100, 100], [-45, 45]), SPRING);
  const shift = useSpring(useTransform(x, [-100, 100], [-50, 50]), SPRING);
  const reduceMotion = useReducedMotion();
  const bubble = useRef<HTMLSpanElement>(null);
  // Offset so the bubble does not leave the screen (photo near the edge).
  const [adjust, setAdjust] = useState(0);
  // No room above the photo (it sits at the top of the screen): the bubble opens below it.
  const [below, setBelow] = useState(false);

  useLayoutEffect(() => {
    const width = bubble.current?.offsetWidth;
    const height = bubble.current?.offsetHeight ?? 0;
    setBelow(!!anchor && anchor.top - GAP - height < MARGIN);
    if (!anchor || !width) return setAdjust(0);
    const left = anchor.x - width / 2;
    const right = anchor.x + width / 2;
    setAdjust(left < MARGIN ? MARGIN - left : right > window.innerWidth - MARGIN ? window.innerWidth - MARGIN - right : 0);
  }, [anchor]);

  const open = () => {
    const r = ref.current?.getBoundingClientRect();
    if (r) setAnchor({ x: r.left + r.width / 2, top: r.top, bottom: r.bottom });
  };
  const move = (e: MouseEvent<HTMLSpanElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left - r.width / 2);
  };

  return (
    <span
      ref={ref}
      className="relative inline-flex"
      onMouseEnter={open}
      onMouseLeave={() => setAnchor(null)}
      onMouseMove={move}
      onFocus={open}
      onBlur={() => setAnchor(null)}
    >
      {children}
      {createPortal(
        <AnimatePresence>
          {anchor && (
            // Outer: only the position (centered above the photo). Inner: the
            // animation - the framer-motion transform would erase the centering if merged.
            <motion.span
              key="avatar-tooltip"
              exit={{ opacity: 0 }}
              style={{ left: anchor.x + adjust, top: below ? anchor.bottom + GAP : anchor.top - GAP }}
              className={cn("pointer-events-none fixed z-[60] -translate-x-1/2", !below && "-translate-y-full")}
            >
              {/* ref here, not on the direct child of AnimatePresence (framer-motion 12 + React 18 warns). */}
              <motion.span
                ref={bubble}
                role="tooltip"
                initial={{ opacity: 0, y: below ? -20 : 20, scale: 0.6 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: ENTER }}
                exit={{ opacity: 0, y: below ? -20 : 20, scale: 0.6 }}
                style={reduceMotion ? undefined : { translateX: shift, rotate }}
                className={cn("relative flex flex-col items-center whitespace-nowrap px-4 py-2", TOOLTIP_MATERIAL)}
              >
                <span
                  aria-hidden
                  className="absolute inset-x-6 -bottom-px h-px bg-gradient-to-r from-transparent via-acento to-transparent"
                />
                <span className="text-sm font-semibold text-fg-1">{name}</span>
                {description && <span className="text-xs text-fg-3">{description}</span>}
              </motion.span>
            </motion.span>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </span>
  );
}
