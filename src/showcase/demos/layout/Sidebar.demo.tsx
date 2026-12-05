import { useState } from "react";
import { Background } from "@/components/layout/Background";
import { Sidebar } from "@/components/layout/Sidebar";
import { footerItems, sections } from "./_nav";

export default function SidebarDemo() {
  const [active, setActive] = useState("projects/active");

  return (
    <div className="flex flex-col gap-2">
      <p className="helper">Left: desktop rail (hover to open). Right: phone drawer mode (onClose present).</p>
      <div className="relative flex h-[460px] gap-8 overflow-hidden rounded-lg border border-[color:var(--line-1)] [transform:translateZ(0)]">
        <Background />
        <div className="w-14 shrink-0">
          <Sidebar
            sections={sections}
            footerItems={footerItems}
            active={active}
            onSelect={setActive}
            version="v1.0.0"
            brandTitle="Acme"
            brandSubtitle="Workspace"
            className="absolute inset-y-0 left-0 z-10"
          />
        </div>
        <div className="ml-auto h-full w-64">
          <Sidebar
            sections={sections}
            footerItems={footerItems}
            active={active}
            onSelect={setActive}
            onClose={() => {}}
            brandTitle="Acme"
            brandSubtitle="Workspace"
          />
        </div>
      </div>
    </div>
  );
}
