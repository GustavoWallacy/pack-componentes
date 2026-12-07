import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SCROLL_AREA, MODAL_FRAME_SCROLL } from "@/components/modal/modalScroll";

export interface DrawerProps {
  title: string;
  /** Line under the title (text or any node). */
  subtitle?: ReactNode;
  onClose: () => void;
  /** "medium" ~420px, "wide" ~560px (on phones the drawer takes the full width). */
  width?: "medium" | "wide";
  /** Fixed actions at the bottom; without it there is no footer. */
  footer?: ReactNode;
  /** A click on the backdrop closes (default: yes). Pass `false` during a sensitive action. */
  closeOnBackdropClick?: boolean;
  /** Accessible label of the close button. */
  closeLabel?: string;
  children: ReactNode;
}

// Modal side panel: same glass look as Modal, 12px gap from the screen edge,
// bottom sheet on phones. Backdrop over the whole screen, fixed header and
// footer, the body scrolls inside (modalScroll.ts). Use it to inspect a record
// next to a board and decide on it. Rendered in a portal on <body>. Esc and a
// click on the backdrop close it; focus moves into the panel, stays trapped
// there and returns to the opener on close.
// A `Modal` opened ON TOP (e.g. a confirmation) works without changes: the
// drawer sits at z-[44], below the Modal (z-[45]), and only reacts to Esc and
// Tab when it is the last modal dialog in the document.

const MATERIAL =
  "border border-[color:var(--glass-border)] bg-glass shadow-glass [backdrop-filter:var(--glass-blur)]";
const BACKDROP = "fixed inset-0 z-[44] bg-[color-mix(in_srgb,var(--surface-0)_45%,transparent)]";
// One literal class per width (the build removes interpolated classes).
const WIDTH: Record<"medium" | "wide", string> = {
  medium: "w-[26.25rem] max-w-[calc(100vw-1.5rem)]",
  wide: "w-[35rem] max-w-[calc(100vw-1.5rem)]",
};
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Drawer({
  title,
  subtitle,
  onClose,
  width = "medium",
  footer,
  closeOnBackdropClick = true,
  closeLabel = "Fechar",
  children,
}: DrawerProps) {
  const panel = useRef<HTMLElement>(null);
  // Read by the keyboard handler without re-running the effect on every render.
  const close = useRef(onClose);
  close.current = onClose;

  // Read during render: a child with `autoFocus` takes focus before effects run.
  const [opener] = useState(() => document.activeElement as HTMLElement | null);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Do not steal focus from a child that already took it (autoFocus).
    if (!panel.current?.contains(document.activeElement)) panel.current?.focus();
    // Only acts if this is the last modal dialog on the page: with a Modal on
    // top, Esc and Tab belong to it.
    const isOnTop = () => {
      const open = document.querySelectorAll('[role="dialog"][aria-modal="true"]');
      return open[open.length - 1] === panel.current;
    };
    const onKey = (e: KeyboardEvent) => {
      if (!panel.current || !isOnTop()) return;
      if (e.key === "Escape") {
        // With an open list inside (Select, DatePicker...) only the list closes.
        if (panel.current.querySelector('[aria-expanded="true"]')) return;
        close.current();
        return;
      }
      if (e.key !== "Tab") return;
      const items = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (items.length === 0) return e.preventDefault();
      const [first, last] = [items[0], items[items.length - 1]];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === panel.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    // Capture phase, like Modal: the drawer mounts first, so it reads Esc BEFORE
    // a Modal on top, while that Modal is still in the DOM (in the bubble phase
    // React would already have unmounted it and one Esc would close both).
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = previousOverflow;
      mounted.current = false;
      // Deferred: React StrictMode runs cleanup + setup back to back in dev, and the
      // focus must not leave an `autoFocus` child in between.
      setTimeout(() => !mounted.current && opener?.focus?.());
    };
  }, []);

  return createPortal(
    // target === currentTarget: a click inside a Modal opened on top (a React
    // child through the portal) bubbles up the React tree to here and must not close the drawer.
    <div
      className={BACKDROP}
      onClick={(e) => closeOnBackdropClick && e.target === e.currentTarget && onClose()}
    >
      <aside
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className={cn(
          "absolute bottom-3 right-3 top-3 flex flex-col rounded-md outline-none",
          WIDTH[width],
          MODAL_FRAME_SCROLL,
          MATERIAL,
          "max-[949px]:inset-x-0 max-[949px]:bottom-0 max-[949px]:top-auto max-[949px]:max-h-[85dvh] max-[949px]:w-auto max-[949px]:max-w-none max-[949px]:rounded-b-none",
        )}
      >
        {/* pl-4/pr-3: the pr-1 of the frame completes 16px on both sides. */}
        <header className="flex shrink-0 items-start gap-2 pb-2 pl-4 pr-3 pt-1">
          <div className="flex min-w-0 flex-1 flex-col gap-0.5 pt-2">
            <span className="font-display text-md font-semibold text-fg-1">{title}</span>
            {subtitle && <span className="text-xs text-fg-3">{subtitle}</span>}
          </div>
          <button
            type="button"
            aria-label={closeLabel}
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded text-fg-2 hover:bg-[color:var(--line-1)] focus-visible:shadow-focus focus-visible:outline-none"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </header>
        <div className="mx-0 shrink-0 border-t border-[color:var(--line-1)]" />
        {/* Scrolls in here, not in the box (modalScroll.ts). */}
        <div className={cn("flex flex-col gap-5 py-4 pl-4 pr-3", SCROLL_AREA)}>{children}</div>
        {footer && (
          <footer className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-[color:var(--line-1)] pb-1 pl-4 pr-3 pt-3">
            {footer}
          </footer>
        )}
      </aside>
    </div>,
    document.body,
  );
}
