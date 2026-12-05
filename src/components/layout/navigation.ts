import type { LucideIcon } from "lucide-react";

// Contract of the side menu (Sidebar + Topbar + AppShell). The owner of the
// layout builds the lists: they arrive here ALREADY filtered by whatever
// permissions your app has - the components only draw them.

export type NavItem = {
  /** Unique id; usually the route (e.g. "/projects"). Groups can use "group:<name>". */
  id: string;
  title: string;
  icon: LucideIcon;
  /** Counter badge (e.g. pending approvals). 0 or missing = nothing. */
  count?: number;
  /** "New" dot (e.g. unseen items). */
  dot?: boolean;
  /** Amber attention triangle (e.g. a section with a pending problem). */
  warning?: boolean;
  /** Subitems: the item becomes a group that opens and closes. One level only. */
  subitems?: NavItem[];
};

export type NavSection = {
  /** Mono uppercase label above the section; without a title, only a divider. */
  title?: string;
  items: NavItem[];
};

export function hasSignal(item: NavItem): boolean {
  return Boolean(item.count || item.dot || item.warning);
}

/** Path from the root to the item, for the header: ["Reports", "Monthly"]. */
export function pathOfItem(sections: NavSection[], id: string): string[] {
  for (const section of sections) {
    for (const item of section.items) {
      if (item.id === id) return [item.title];
      const child = item.subitems?.find((s) => s.id === id);
      if (child) return [item.title, child.title];
    }
  }
  return [];
}
