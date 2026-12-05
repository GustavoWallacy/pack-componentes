import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import { LiquidGlassFilter } from "@/components/glass/LiquidGlassFilter";
import { Background } from "./Background";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { pathOfItem, type NavItem, type NavSection } from "./navigation";

export interface AppShellProps {
  sections: NavSection[];
  footerItems?: NavItem[];
  /** Id of the active item. */
  active: string;
  onNavigate: (id: string) => void;
  version?: string;
  /** Overrides the header breadcrumb (default: the path of the active item). */
  path?: string[];
  /** Right side of the Topbar: bell, user menu. */
  topbarRight?: ReactNode;
  /** Brand mark of the sidebar (any 28px node). See Sidebar. */
  logo?: ReactNode;
  brandTitle?: string;
  brandSubtitle?: string;
  /**
   * Use the browser viewport (`h-dvh`, the default) or the parent box
   * (`h-full`, handy to embed the shell inside a demo frame).
   */
  contained?: boolean;
  className?: string;
  children: ReactNode;
}

// App shell: Background + Sidebar (56px rail on desktop that opens OVER the
// content on hover - nothing is redrawn on every pass; a drawer on phones) +
// the scrolling area, with the Topbar sticky at its top. The Topbar lives
// INSIDE the scrolling area so content can poke above its line while the page
// is at rest; once scrolled, the Topbar gets glass and sits above the content.
// Sticky content in your pages should use `top-16` (48px Topbar + 16px gap).
export function AppShell({
  sections,
  footerItems,
  active,
  onNavigate,
  version,
  path,
  topbarRight,
  logo,
  brandTitle,
  brandSubtitle,
  contained,
  className,
  children,
}: AppShellProps) {
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const finalPath = path ?? pathOfItem([...sections, { items: footerItems ?? [] }], active);

  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawer]);

  const brand = { logo, brandTitle, brandSubtitle };

  return (
    <div
      className={cn(
        "relative isolate flex overflow-hidden text-fg-1",
        contained ? "h-full" : "h-dvh",
        className,
      )}
    >
      <Background />
      <LiquidGlassFilter />

      {/* The layout only reserves the rail; the open Sidebar floats over it (z-40: above the content's dropdowns). */}
      <div className="relative z-40 w-14 shrink-0 max-[949px]:hidden">
        <Sidebar
          sections={sections}
          footerItems={footerItems}
          active={active}
          onSelect={onNavigate}
          version={version}
          className="absolute inset-y-0 left-0"
          {...brand}
        />
      </div>

      <div className="min-h-0 min-w-0 flex-1 overflow-y-auto" onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 0)}>
        <Topbar path={finalPath} scrolled={scrolled} onOpenDrawer={() => setDrawer(true)}>
          {topbarRight}
        </Topbar>
        <main className="p-4">{children}</main>
      </div>

      {/* Drawer in a portal on <body>, so it is never clipped by an ancestor. */}
      {drawer &&
        createPortal(
          <div className="fixed inset-0 z-50 flex min-[950px]:hidden">
            <div aria-hidden className="absolute inset-0 bg-black/60" onClick={() => setDrawer(false)} />
            <Sidebar
              sections={sections}
              footerItems={footerItems}
              active={active}
              onSelect={(id) => {
                setDrawer(false);
                onNavigate(id);
              }}
              version={version}
              onClose={() => setDrawer(false)}
              className="max-w-[85vw] shadow-lg"
              {...brand}
            />
          </div>,
          document.body,
        )}
    </div>
  );
}
