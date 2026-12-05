import { Bell } from "lucide-react";
import { IconButton } from "@/components/buttons/IconButton";
import { Topbar } from "@/components/layout/Topbar";
import { UserMenu } from "@/components/layout/UserMenu";

export default function TopbarDemo() {
  return (
    <div className="flex flex-col gap-4">
      {[false, true].map((scrolled) => (
        <div key={String(scrolled)} className="flex flex-col gap-1">
          <span className="helper">{scrolled ? "scrolled = true (glass)" : "scrolled = false (transparent)"}</span>
          <div className="overflow-hidden rounded-lg border border-[color:var(--line-1)] bg-canvas bg-tam-canvas">
            <Topbar path={["Reports", "Monthly"]} scrolled={scrolled} onOpenDrawer={() => {}}>
              <IconButton icon={Bell} label="Notifications" count={3} />
              <UserMenu name="Alex Kim" role="Admin" onSignOut={() => {}} />
            </Topbar>
          </div>
        </div>
      ))}
    </div>
  );
}
