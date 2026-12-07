import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { UserMenu } from "@/components/layout/UserMenu";
import { pathOfItem } from "@/components/layout/navigation";
import { footerItems, sections } from "./_nav";

export default function AppShellDemo() {
  const [active, setActive] = useState("dashboard");

  return (
    <div className="flex flex-col gap-2">
      <p className="helper">
        Passe o mouse na barra lateral para abrir o menu; numa janela estreita, o botão de menu abre uma gaveta. Role o conteúdo para ver a barra superior ganhar vidro.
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
          brandSubtitle="Espaço de trabalho"
          topbarRight={<UserMenu name="Ana Souza" role="Admin" email="ana@exemplo.com" onSignOut={() => {}} />}
        >
          <div className="flex flex-col gap-3">
            <h2 className="h2">{pathOfItem([...sections, { items: footerItems }], active).join(" / ")}</h2>
            {Array.from({ length: 14 }, (_, i) => (
              <div key={i} className="rounded-md border border-[color:var(--line-1)] bg-surface-2 p-4 text-sm text-fg-2">
                Bloco de conteúdo {i + 1}
              </div>
            ))}
          </div>
        </AppShell>
      </div>
    </div>
  );
}
