import { useEffect, useState } from "react";
import { AlertTriangle, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { hasSignal, type NavItem } from "./navigation";

export interface SidebarItemProps {
  item: NavItem;
  /** Id of the active item. */
  active: string;
  onSelect: (id: string) => void;
  /** 56px rail (sidebar at rest): the name fades out; the icon stays in place. */
  collapsed?: boolean;
  /** Phone drawer: taller row for touch. */
  touch?: boolean;
  /** 1 = subitem of a group (indent + vertical guide). */
  level?: 0 | 1;
}

// Active item = CUTOUT: the item shows the page background (same layers as
// <Background>, bg-fixed) and the ::before/::after are the concave corners that
// join the cutout to the right border of the sidebar.
const CUTOUT =
  "relative z-[1] mr-0 my-1 rounded-l-recorte rounded-r-none pr-3 font-semibold text-fg-1 bg-surface-0 bg-canvas bg-tam-canvas bg-fixed " +
  "before:pointer-events-none before:absolute before:-top-4 before:right-0 before:h-4 before:w-4 before:content-[''] before:bg-surface-0 before:bg-canvas before:bg-tam-canvas before:bg-fixed before:[mask-image:radial-gradient(circle_16px_at_0_0,transparent_16px,black_16px)] " +
  "after:pointer-events-none after:absolute after:-bottom-4 after:right-0 after:h-4 after:w-4 after:content-[''] after:bg-surface-0 after:bg-canvas after:bg-tam-canvas after:bg-fixed after:[mask-image:radial-gradient(circle_16px_at_0_100%,transparent_16px,black_16px)]";

const NORMAL = "mx-2 my-px rounded-nav text-fg-2 hover:bg-[color:var(--line-1)] hover:text-fg-1";

// Warnings and counters ask for action (amber); the dot is only news (accent).
const dotColor = (items: NavItem[]) => (items.some((i) => i.warning || i.count) ? "bg-warn" : "bg-acento");

function Signals({ item, collapsed }: { item: NavItem; collapsed?: boolean }) {
  if (!hasSignal(item)) return null;
  // The rail has no room for a number: any signal becomes a dot on the icon corner.
  if (collapsed) {
    return <span className={cn("absolute right-2 top-1.5 h-1.5 w-1.5 rounded-full", dotColor([item]))} />;
  }
  return (
    <span className="ml-auto flex shrink-0 items-center gap-1.5">
      {item.warning && <AlertTriangle className="h-3 w-3 text-warn" strokeWidth={1.5} />}
      {!!item.count && (
        <span className="mono min-w-4 rounded-full bg-warn px-1 text-center text-2xs font-semibold leading-4 text-warn-sobre">
          {item.count > 99 ? "99+" : item.count}
        </span>
      )}
      {item.dot && <span className="h-1.5 w-1.5 rounded-full bg-acento" />}
    </span>
  );
}

export function SidebarItem({ item, active, onSelect, collapsed, touch, level = 0 }: SidebarItemProps) {
  const Icon = item.icon;
  const subitems = item.subitems ?? [];
  const isGroup = subitems.length > 0;
  const containsActive = subitems.some((s) => s.id === active);
  const [open, setOpen] = useState(containsActive);
  // Open AND animation finished: only then may the children overflow (the
  // active child's cutout sticks out 16px up and down). While animating or
  // closed, overflow-hidden - otherwise children would show over the items below.
  const [settled, setSettled] = useState(containsActive);

  // Navigated into the group from outside (route, search): open to show where we are.
  useEffect(() => {
    if (containsActive) setOpen(true);
  }, [containsActive]);

  useEffect(() => {
    if (!open) {
      setSettled(false);
      return;
    }
    const t = setTimeout(() => setSettled(true), 340); // duration-320 + slack
    return () => clearTimeout(t);
  }, [open]);

  const isActive = !isGroup && item.id === active;
  const height = touch ? "py-3" : "py-2";
  // Same structure on the rail and open: the icon never moves - 8px margin +
  // 12px = center of the 56px rail - and only the name fades. A subitem loses
  // its indent on the rail, sliding along with the width.
  const indent = level === 0 ? "pl-3 pr-2.5" : collapsed ? "pl-3 pr-2.5" : "pl-8 pr-2.5";
  const transition =
    level === 0 ? "transition-colors duration-120" : "transition-[color,background-color,padding] duration-300";
  const fade = cn("transition-opacity duration-300 ease-ds", collapsed ? "opacity-0" : "opacity-100");
  const childrenSignal = isGroup && !open && subitems.some(hasSignal);

  const button = (
    <button
      type="button"
      aria-label={collapsed ? item.title : undefined}
      aria-current={isActive ? "page" : undefined}
      aria-expanded={isGroup ? open : undefined}
      onClick={() => (isGroup ? setOpen((o) => !o) : onSelect(item.id))}
      className={cn(
        "group relative ml-2 flex items-center gap-2.5 whitespace-nowrap text-sm font-medium ease-ds focus-visible:shadow-focus focus-visible:outline-none",
        transition,
        height,
        indent,
        isActive ? CUTOUT : NORMAL,
      )}
    >
      <Icon className={cn("h-4 w-4 shrink-0", isActive && "text-acento-texto")} strokeWidth={1.5} />
      <span className={cn("truncate", fade)}>{item.title}</span>
      {isGroup ? (
        <>
          {/* Closed group: the children's signal climbs to the title (on the rail, a dot on the icon corner). */}
          {collapsed && childrenSignal && (
            <span
              className={cn("absolute right-2 top-1.5 h-1.5 w-1.5 rounded-full", dotColor(subitems.filter(hasSignal)))}
            />
          )}
          <span className={cn("ml-auto flex items-center gap-1.5", fade)}>
            {childrenSignal && (
              <span className={cn("h-1.5 w-1.5 rounded-full", dotColor(subitems.filter(hasSignal)))} />
            )}
            <ChevronRight
              className={cn("h-3.5 w-3.5 text-fg-3 transition-transform duration-200", open && "rotate-90")}
              strokeWidth={1.5}
            />
          </span>
        </>
      ) : (
        <Signals item={item} collapsed={collapsed} />
      )}
    </button>
  );

  if (!isGroup) return button;

  return (
    <>
      {button}
      {/* An open group gets 12px after its last subitem: it separates a group
          from the next one. The margin lives out here, not as padding inside -
          0fr does not shrink padding and it would leak over the item below.
          The column is pinned to the menu width (minmax 0): without it the
          column stretches to the text and, on the rail, the signal leaves the visible area. */}
      <div
        className={cn(
          "grid grid-cols-[minmax(0,1fr)] transition-[grid-template-rows,opacity,margin] duration-320 ease-ds",
          open ? "mb-3 grid-rows-[1fr] opacity-100" : "mb-0 grid-rows-[0fr] opacity-0",
        )}
      >
        <div className={cn("relative flex min-h-0 flex-col", !settled && "overflow-hidden")}>
          <span aria-hidden className={cn("absolute inset-y-1 left-6 w-px bg-[color:var(--line-1)]", fade)} />
          {subitems.map((child) => (
            <SidebarItem
              key={child.id}
              item={child}
              active={active}
              onSelect={onSelect}
              collapsed={collapsed}
              touch={touch}
              level={1}
            />
          ))}
        </div>
      </div>
    </>
  );
}
