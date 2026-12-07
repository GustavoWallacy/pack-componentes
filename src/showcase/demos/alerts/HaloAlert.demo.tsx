import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { HaloAlert } from "@/components/alerts/HaloAlert";

export default function HaloAlertDemo() {
  const [shown, setShown] = useState(false);
  return (
    <div className="flex flex-col items-start gap-3">
      <p className="text-sm text-fg-2">O alerta não bloqueia a tela e não fecha sozinho: quem o exibe decide quanto tempo ele fica.</p>
      <button
        type="button"
        onClick={() => setShown((s) => !s)}
        className="rounded border border-[color:var(--line-2)] px-3 py-1.5 text-sm text-fg-1 hover:bg-[color:var(--line-1)]"
      >
        {shown ? "Ocultar alerta" : "Mostrar alerta"}
      </button>
      {shown && (
        <HaloAlert
          icon={AlertTriangle}
          title="Pico de acessos detectado"
          text="As requisições estão 4 vezes acima do normal. Estamos adicionando capacidade; nenhuma ação necessária."
        />
      )}
    </div>
  );
}
