import { useState } from "react";
import { FolderKanban } from "lucide-react";
import { Modal } from "@/components/modal/Modal";

const btn =
  "rounded border border-[color:var(--line-2)] bg-surface-2 px-3 py-1.5 text-sm text-fg-1 hover:bg-surface-3";
const primary = "rounded bg-acento px-3 py-1.5 text-sm font-semibold text-acento-sobre";

export default function ModalDemo() {
  const [simple, setSimple] = useState(false);
  const [rich, setRich] = useState(false);

  return (
    <div className="flex flex-wrap gap-3">
      <button className={btn} data-capture-trigger onClick={() => setSimple(true)}>
        Abrir modal simples
      </button>
      <button className={btn} onClick={() => setRich(true)}>
        Abrir modal com ícone, selo e rodapé
      </button>
      <p className="helper w-full">Esc, o fundo ou o botão de fechar dispensam o modal. No celular ele vira uma folha na base da tela.</p>

      {simple && (
        <Modal title="Renomear projeto" onClose={() => setSimple(false)}>
          <label className="flex flex-col gap-1 text-sm text-fg-2">
            Nome do projeto
            <input
              autoFocus
              defaultValue="Redesenho do site"
              className="rounded border border-[color:var(--line-2)] bg-surface-2 px-3 py-2 text-fg-1 outline-none focus-visible:shadow-focus"
            />
          </label>
        </Modal>
      )}

      {rich && (
        <Modal
          title="Redesenho do site"
          description="Responsável: Ana Souza - atualizado há 2 dias"
          icon={
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-acento-soft text-acento-texto">
              <FolderKanban className="h-4 w-4" strokeWidth={1.5} />
            </span>
          }
          titleAction={
            <span className="mono rounded-full bg-surface-3 px-2 py-0.5 text-2xs text-fg-2">4/5 tarefas</span>
          }
          actions={
            <button className="rounded px-2 py-1 text-xs text-fg-2 hover:bg-[color:var(--line-1)]">Compartilhar</button>
          }
          onClose={() => setRich(false)}
          footer={
            <div className="flex justify-end gap-2">
              <button className={btn} onClick={() => setRich(false)}>
                Cancelar
              </button>
              <button className={primary} onClick={() => setRich(false)}>
                Salvar alterações
              </button>
            </div>
          }
        >
          <p className="text-sm text-fg-2">
            O conteúdo rola dentro da caixa quando fica mais alto que a tela. Adicione quantas seções precisar.
          </p>
          {["Briefing", "Wireframes", "Design visual", "Desenvolvimento", "Testes"].map((t, i) => (
            <div key={t} className="flex items-center justify-between rounded-md border border-[color:var(--line-1)] px-3 py-2">
              <span className="text-sm text-fg-1">{t}</span>
              <span className="mono text-xs text-fg-3">{i < 4 ? "Concluído" : "Em andamento"}</span>
            </div>
          ))}
        </Modal>
      )}
    </div>
  );
}
