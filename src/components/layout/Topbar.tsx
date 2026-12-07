import { Fragment, type ReactNode } from "react";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { IconButton } from "@/components/buttons/IconButton";

export interface TopbarProps {
  /** E.g. ["Reports", "Monthly"]. On phones only the last part shows. */
  path: string[];
  /** The content area has scrolled: the bar gets glass and sits above the content. */
  scrolled: boolean;
  onOpenDrawer: () => void;
  /** Right side: bell, user menu. */
  children?: ReactNode;
  /** Accessible label of the menu button (phones). */
  menuLabel?: string;
  /** Accessible name of the breadcrumb <nav>. */
  breadcrumbLabel?: string;
}

// 48px top bar. Phones (< 950px): the corner button opens the menu drawer; on
// desktop there is no button - the sidebar opens on mouse over. Sticky inside
// the scrolling area (see AppShell): at rest it is transparent and BELOW the
// content (what pokes out of a card passes over the line); scrolled, it is
// glass and ABOVE everything. With one of its menus open (a button with
// aria-haspopup + aria-expanded) it rises even at rest - otherwise the menu
// would sit behind the glass cards.
export function Topbar({
  path,
  scrolled,
  onOpenDrawer,
  children,
  menuLabel = "Abrir menu",
  breadcrumbLabel = "Você está aqui",
}: TopbarProps) {
  return (
    <header
      data-casca=""
      className={cn(
        "sticky top-0 flex h-12 items-center gap-2 border-b px-3 transition-colors duration-200 has-[[aria-haspopup][aria-expanded=true]]:z-20 max-[949px]:px-2",
        scrolled && "z-20 bg-[color-mix(in_srgb,var(--surface-0)_82%,transparent)] [backdrop-filter:var(--glass-blur)]",
      )}
    >
      <IconButton icon={Menu} label={menuLabel} onClick={onOpenDrawer} className="min-[950px]:hidden" />

      <nav aria-label={breadcrumbLabel} className="flex min-w-0 items-center gap-1.5 text-sm">
        {path.map((part, i) => {
          const last = i === path.length - 1;
          return (
            <Fragment key={`${i}-${part}`}>
              {i > 0 && <span className="text-fg-4 max-[949px]:hidden">/</span>}
              <span
                aria-current={last ? "page" : undefined}
                className={last ? "truncate font-medium text-fg-1" : "truncate text-fg-3 max-[949px]:hidden"}
              >
                {part}
              </span>
            </Fragment>
          );
        })}
      </nav>

      <div className="ml-auto flex shrink-0 items-center gap-1">{children}</div>
    </header>
  );
}
