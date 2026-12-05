import { BarChart3, FolderKanban, LayoutDashboard, Settings } from "lucide-react";
import type { NavItem, NavSection } from "@/components/layout/navigation";

// Neutral example menu shared by the layout demos.
export const sections: NavSection[] = [
  {
    items: [
      { id: "dashboard", title: "Dashboard", icon: LayoutDashboard },
      {
        id: "group:projects",
        title: "Projects",
        icon: FolderKanban,
        subitems: [
          { id: "projects/active", title: "Active", icon: FolderKanban, count: 3 },
          { id: "projects/archived", title: "Archived", icon: FolderKanban },
        ],
      },
    ],
  },
  {
    title: "Insights",
    items: [{ id: "reports", title: "Reports", icon: BarChart3, dot: true }],
  },
];

export const footerItems: NavItem[] = [{ id: "settings", title: "Settings", icon: Settings }];
