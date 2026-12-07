import { useState } from "react";
import { BarChart3, Bell, FolderKanban, LayoutDashboard } from "lucide-react";
import { Background } from "@/components/layout/Background";
import { SidebarItem } from "@/components/layout/SidebarItem";

export default function SidebarItemDemo() {
  const [active, setActive] = useState("dashboard");
  const items = [
    { id: "dashboard", title: "Painel", icon: LayoutDashboard },
    { id: "alerts", title: "Alertas", icon: Bell, count: 12 },
    { id: "reports", title: "Relatórios", icon: BarChart3, dot: true },
    { id: "warn", title: "Cobrança", icon: FolderKanban, warning: true },
  ];
  return (
    <div className="relative flex gap-6 overflow-hidden rounded-lg border border-[color:var(--line-1)] p-0 [transform:translateZ(0)]">
      <Background />
      {[false, true].map((collapsed) => (
        <div key={String(collapsed)} className={`relative flex flex-col bg-sidebar py-3 ${collapsed ? "w-14" : "w-56"}`}>
          {items.map((item) => (
            <SidebarItem key={item.id} item={item} active={active} onSelect={setActive} collapsed={collapsed} />
          ))}
        </div>
      ))}
    </div>
  );
}
