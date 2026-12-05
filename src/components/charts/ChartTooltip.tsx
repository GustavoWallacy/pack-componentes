import { useEffect, useLayoutEffect, useRef, useState, type ComponentProps } from "react";
import { createPortal } from "react-dom";
import { ChartTooltipBox } from "./ChartTooltipBox";

export type ChartTooltipProps = ComponentProps<typeof ChartTooltipBox> & {
  /** `active` from the Recharts Tooltip. */
  active: boolean;
};

const OFFSET = 14;
const MARGIN = 8;

// Last pointer position (mouse or finger): Recharts activates the tooltip with
// the pointer resting on the point, before any new movement.
let lastPointer: { x: number; y: number } | null = null;
if (typeof window !== "undefined") {
  const save = (e: PointerEvent) => (lastPointer = { x: e.clientX, y: e.clientY });
  window.addEventListener("pointermove", save, { passive: true });
  window.addEventListener("pointerdown", save, { passive: true });
}

// Chart tooltip (Recharts) in a portal on <body>, attached to the pointer and
// flipping sides near the screen edge, so it escapes cards, scroll columns and
// overflow:hidden. Use it as the `content` of the Recharts <Tooltip>.
// The computed position goes in `style`.
export function ChartTooltip({ active, ...box }: ChartTooltipProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState<{ x: number; y: number } | null>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);

  useEffect(() => {
    if (!active) {
      setMouse(null);
      setPos(null);
      return;
    }
    setMouse(lastPointer);
    const onMove = (e: PointerEvent) => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [active]);

  useLayoutEffect(() => {
    const rect = ref.current?.getBoundingClientRect();
    if (!mouse || !rect) return setPos(null);
    let left = mouse.x + OFFSET;
    let top = mouse.y + OFFSET;
    if (left + rect.width > window.innerWidth - MARGIN) left = mouse.x - rect.width - OFFSET;
    if (top + rect.height > window.innerHeight - MARGIN) top = mouse.y - rect.height - OFFSET;
    setPos({ left: Math.max(MARGIN, left), top: Math.max(MARGIN, top) });
  }, [mouse]);

  if (!active || !mouse) return null;
  return createPortal(
    <div
      ref={ref}
      style={{ left: pos?.left ?? mouse.x + OFFSET, top: pos?.top ?? mouse.y + OFFSET, visibility: pos ? "visible" : "hidden" }}
      className="pointer-events-none fixed z-[60]"
    >
      <ChartTooltipBox {...box} />
    </div>,
    document.body,
  );
}
