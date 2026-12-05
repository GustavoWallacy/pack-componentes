import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { UserMenu } from "@/components/layout/UserMenu";
import { footerItems, sections } from "./_nav";

export default function AppShellDemo() {
  const [active, setActive] = useState("dashboard");

  return (
    <div className="flex flex-col gap-2">
      <p className="helper">
        Hover the rail to open the sidebar; on a narrow window the menu button opens a drawer. Scroll the content to see the Topbar gain glass.
      </p>
      {/* `transform` makes this box the containing block of the shell's fixed background, so the demo stays inside the frame. */}
      <div className="h-[520px] overflow-hidden rounded-lg border border-[color:var(--line-1)] [transform:translateZ(0)]">
        <AppShell
          contained
          sections={sections}
          footerItems={footerItems}
          active={active}
          onNavigate={setActive}
          version="v1.0.0"
          brandTitle="Acme"
          brandSubtitle="Workspace"
          topbarRight={<UserMenu name="Alex Kim" role="Admin" email="alex@example.com" onSignOut={() => {}} />}
        >
          <div className="flex flex-col gap-3">
            <h2 className="h2">{active}</h2>
            {Array.from({ length: 14 }, (_, i) => (
              <div key={i} className="rounded-md border border-[color:var(--line-1)] bg-surface-2 p-4 text-sm text-fg-2">
                Content block {i + 1}
              </div>
            ))}
          </div>
        </AppShell>
      </div>
    </div>
  );
}
