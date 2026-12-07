import { Bell } from "lucide-react";
import { IconButton } from "@/components/buttons/IconButton";
import { Topbar } from "@/components/layout/Topbar";
import { UserMenu } from "@/components/layout/UserMenu";

export default function TopbarDemo() {
  return (
    <div className="flex flex-col gap-4">
      {[false, true].map((scrolled) => (
        <div key={String(scrolled)} className="flex flex-col gap-1">
          <span className="helper">{scrolled ? "scrolled = true (vidro)" : "scrolled = false (transparente)"}</span>
          <div className="min-h-[11rem] overflow-hidden rounded-lg border border-[color:var(--line-1)] bg-canvas bg-tam-canvas">
            <Topbar path={["Relatórios", "Mensal"]} scrolled={scrolled} onOpenDrawer={() => {}}>
              <IconButton icon={Bell} label="Notificações" count={3} />
              <UserMenu name="Ana Souza" role="Admin" onSignOut={() => {}} />
            </Topbar>
          </div>
        </div>
      ))}
    </div>
  );
}
