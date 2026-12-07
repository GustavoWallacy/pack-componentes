import { Fragment, useState, type FocusEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SidebarItem } from "./SidebarItem";
import type { NavItem, NavSection } from "./navigation";

export interface SidebarProps {
  sections: NavSection[];
  /** Fixed items at the bottom (e.g. Settings, Help). */
  footerItems?: NavItem[];
  /** Id of the active item. */
  active: string;
  onSelect: (id: string) => void;
  /** Version label shown under the footer items (e.g. "v1.0.0"). */
  version?: string;
  /** Present = phone drawer mode (264px, close button, bigger touch targets). */
  onClose?: () => void;
  /** Brand mark at the top-left: any 28px node (an <img>, an svg, initials). A neutral placeholder renders if omitted. */
  logo?: ReactNode;
  /** Brand name next to the logo (hidden on the rail). */
  brandTitle?: string;
  /** Small mono line under the brand name. */
  brandSubtitle?: string;
  /** Accessible name of the <nav>. */
  navLabel?: string;
  /** Accessible label of the close button (drawer mode). */
  closeLabel?: string;
  className?: string;
}

// Width of the rail (w-14) and of the open menu (w-sidebar = 220px).
const RAIL_WIDTH = 56;
const OPEN_WIDTH = 220;

const DIVIDER = <div aria-hidden className="mx-3 my-2 h-px bg-[color:var(--line-1)]" />;

const DEFAULT_LOGO = (
  <span
    aria-hidden
    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-acento text-xs font-bold text-acento-sobre"
  >
    A
  </span>
);

// Sidebar: brand header, surface tinted with --sidebar-color, active item as a
// cutout, sections, groups that open and close, rail.
// Desktop: at rest it is a rail of icons; with the mouse over it (or keyboard
// focus inside) it opens, and closes on leave - the width animates and the
// names fade in place, nothing moves. No collapse button. The AppShell
// positions it (it opens OVER the content).
// It receives a ready list: permission logic belongs to whoever builds `sections`.
export function Sidebar({
  sections,
  footerItems = [],
  active,
  onSelect,
  version,
  onClose,
  logo = DEFAULT_LOGO,
  brandTitle = "Nome do app",
  brandSubtitle,
  navLabel = "Navegação principal",
  closeLabel = "Fechar menu",
  className,
}: SidebarProps) {
  const drawer = Boolean(onClose);
  const [open, setOpen] = useState(false);
  const collapsed = !drawer && !open;
  const reduceMotion = useReducedMotion();
  const fade = cn("transition-opacity duration-300 ease-ds", collapsed ? "opacity-0" : "opacity-100");

  const onBlurOut = (e: FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
  };
  const byMouse = drawer
    ? {}
    : {
        onMouseEnter: () => setOpen(true),
        onMouseLeave: () => setOpen(false),
        onFocus: () => setOpen(true),
        onBlur: onBlurOut,
      };

  const renderItem = (it: NavItem) => (
    <SidebarItem key={it.id} item={it} active={active} onSelect={onSelect} collapsed={collapsed} touch={drawer} />
  );

  return (
    <motion.aside
      data-casca=""
      initial={false}
      animate={drawer ? undefined : { width: open ? OPEN_WIDTH : RAIL_WIDTH }}
      transition={reduceMotion ? { duration: 0 } : undefined}
      {...byMouse}
      className={cn(
        "relative flex h-full flex-col overflow-hidden bg-sidebar",
        drawer ? "w-64" : "w-14",
        open && "shadow-lg",
        className,
      )}
    >
      {/* Bottom-up glow in the glass themes (--sidebar-brilho); elsewhere, nothing. */}
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-[image:var(--sidebar-brilho,none)]" />
      {/* Right border as an element, not border-r: the active item's cutout paints over it. */}
      <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-px bg-[color:var(--line-1)]" />

      {/* pl-3.5: the 28px mark sits at the center of the rail and does not move on open. */}
      <div className="relative flex h-12 shrink-0 items-center gap-2 border-b pl-3.5 pr-3">
        {logo}
        <div className={cn("flex min-w-0 flex-col whitespace-nowrap leading-tight", fade)}>
          <span className="truncate text-sm font-semibold text-fg-1">{brandTitle}</span>
          {brandSubtitle && (
            <span className="mono text-2xs uppercase tracking-widest text-fg-3">{brandSubtitle}</span>
          )}
        </div>
        {onClose && (
          <button
            type="button"
            aria-label={closeLabel}
            onClick={onClose}
            className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded text-fg-2 hover:bg-[color:var(--line-1)] hover:text-fg-1"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        )}
      </div>

      {/* pt-3/pb-3: room for the cutout corner when the first or last item is active. */}
      <nav
        aria-label={navLabel}
        className="relative flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {sections.map((section, i) => (
          <Fragment key={section.title ?? i}>
            {/* Section title fades on the rail but keeps its height: nothing jumps on open. */}
            {section.title ? (
              <span className={cn("label-micro whitespace-nowrap px-4 pb-1 pt-3", fade)}>{section.title}</span>
            ) : (
              i > 0 && DIVIDER
            )}
            {section.items.map(renderItem)}
          </Fragment>
        ))}
      </nav>

      {footerItems.length > 0 && (
        <div className="relative flex shrink-0 flex-col border-t py-2">
          {footerItems.map(renderItem)}
          {/* fg-2: at the foot of the sidebar the glow is stronger and fg-3 drops below readable contrast */}
          {version && <span className={cn("mono whitespace-nowrap px-4 pt-1 text-2xs text-fg-2", fade)}>{version}</span>}
        </div>
      )}
    </motion.aside>
  );
}
