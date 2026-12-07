import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ModalProps {
  title: string;
  /** Line under the title (text, or any node such as a phone number with a copy button). */
  description?: ReactNode;
  /** Icon at the left of the title (already wrapped in its tinted square, if you want one). */
  icon?: ReactNode;
  /** Next to the title (e.g. a "4/5 done" badge). */
  titleAction?: ReactNode;
  /** Header buttons, to the left of the close button. */
  actions?: ReactNode;
  onClose: () => void;
  /** Note or actions of the footer, below a divider line. */
  footer?: ReactNode;
  /** Accessible label of the close button. */
  closeLabel?: string;
  children: ReactNode;
}

// Centered dialog. Lean: title, content and footer in a single glass box that
// scrolls as a whole; enters with a spring. On phones (< 950px) it becomes a
// bottom sheet at full width. Rendered in a portal on <body>; Esc and a click
// on the backdrop close it; focus moves into the dialog, is trapped there
// with Tab and returns to the opener on close.

const MATERIAL =
  "border border-[color:var(--glass-border)] bg-glass shadow-glass [backdrop-filter:var(--glass-blur)]";
// z-[45]: above the sidebar (z-40), below page-level tooling at z-50.
const BACKDROP =
  "fixed inset-0 z-[45] flex items-center justify-center p-4 bg-[color-mix(in_srgb,var(--surface-0)_60%,transparent)] backdrop-blur-sm max-[949px]:items-end max-[949px]:p-0";
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Modal({
  title,
  description,
  icon,
  titleAction,
  actions,
  onClose,
  footer,
  closeLabel = "Fechar",
  children,
}: ModalProps) {
  const box = useRef<HTMLDivElement>(null);
  const titleId = useId();
  // Read by the Esc handler without re-running the effect on every render.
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
    if (!box.current?.contains(document.activeElement)) box.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      // Esc with an open list inside (Select, DatePicker, TimePicker): only the
      // list closes - it listens to Esc itself. Without this the whole modal closed.
      if (e.key === "Escape") return box.current?.querySelector('[aria-expanded="true"]') ? undefined : close.current();
      if (e.key !== "Tab" || !box.current) return;
      // Focus trap: from the last element back to the first (and the reverse with Shift).
      const items = [...box.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (items.length === 0) return e.preventDefault();
      const [first, last] = [items[0], items[items.length - 1]];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === box.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    // Capture phase: runs BEFORE the Esc of an open popover, while it is still open.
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
    <div className={BACKDROP} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <motion.div
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        initial={{ opacity: 0, scale: 0.94, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        className={cn(
          "flex max-h-[85vh] w-[min(34rem,100%)] flex-col gap-4 overflow-y-auto overscroll-contain rounded-lg p-6 outline-none",
          MATERIAL,
          "max-[949px]:max-h-[88dvh] max-[949px]:w-full max-[949px]:rounded-b-none max-[949px]:p-4",
        )}
      >
        <div className="flex items-start gap-2">
          <div className="flex min-w-0 flex-1 items-start gap-3">
            {icon}
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="flex flex-wrap items-center gap-2">
                <span id={titleId} className="font-display text-md font-semibold text-fg-1">
                  {title}
                </span>
                {titleAction}
              </span>
              {description && <span className="text-xs text-fg-3">{description}</span>}
            </div>
          </div>
          {actions && <div className="flex shrink-0 items-center gap-1">{actions}</div>}
          <button
            type="button"
            aria-label={closeLabel}
            onClick={onClose}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-fg-2 hover:bg-[color:var(--line-1)] focus-visible:shadow-focus focus-visible:outline-none max-[949px]:h-10 max-[949px]:w-10"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
        <div className="flex flex-col gap-5">{children}</div>
        {footer && (
          <div className="-mx-6 border-t border-[color:var(--line-1)] px-6 pt-4 max-[949px]:-mx-4 max-[949px]:px-4">
            {footer}
          </div>
        )}
      </motion.div>
    </div>,
    document.body,
  );
}
