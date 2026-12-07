import { BarChart3, FolderKanban, LayoutDashboard, Settings } from "lucide-react";
import type { NavItem, NavSection } from "@/components/layout/navigation";

// Menu de exemplo neutro shared by the layout demos.
export const sections: NavSection[] = [
  {
    items: [
      { id: "dashboard", title: "Painel", icon: LayoutDashboard },
      {
        id: "group:projects",
        title: "Projetos",
        icon: FolderKanban,
        subitems: [
          { id: "projects/active", title: "Ativos", icon: FolderKanban, count: 3 },
          { id: "projects/archived", title: "Arquivados", icon: FolderKanban },
        ],
      },
    ],
  },
  {
    title: "Análises",
    items: [{ id: "reports", title: "Relatórios", icon: BarChart3, dot: true }],
  },
];

export const footerItems: NavItem[] = [{ id: "settings", title: "Configurações", icon: Settings }];
