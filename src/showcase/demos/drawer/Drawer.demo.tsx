import { useState } from "react";
import { Drawer } from "@/components/drawer/Drawer";
import { Modal } from "@/components/modal/Modal";

const btn =
  "rounded border border-[color:var(--line-2)] bg-surface-2 px-3 py-1.5 text-sm text-fg-1 hover:bg-surface-3";
const primary = "rounded bg-acento px-3 py-1.5 text-sm font-semibold text-acento-sobre";

export default function DrawerDemo() {
  const [width, setWidth] = useState<"medium" | "wide" | null>(null);
  const [confirm, setConfirm] = useState(false);

  return (
    <div className="flex flex-wrap gap-3">
      <button className={btn} data-capture-trigger onClick={() => setWidth("medium")}>
        Abrir gaveta média
      </button>
      <button className={btn} onClick={() => setWidth("wide")}>
        Abrir gaveta larga
      </button>
      <p className="helper w-full">
        O botão "Arquivar" do rodapé abre um modal por cima: o Esc fecha primeiro só o modal, depois a gaveta.
      </p>

      {width && (
        <Drawer
          title="Detalhes da tarefa"
          subtitle="Revisão de design - Redesenho do site"
          width={width}
          onClose={() => setWidth(null)}
          footer={
            <>
              <button className={btn} onClick={() => setConfirm(true)}>
                Arquivar
              </button>
              <button className={primary} onClick={() => setWidth(null)}>
                Concluir
              </button>
            </>
          }
        >
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className="flex flex-col gap-0.5 rounded-md border border-[color:var(--line-1)] px-3 py-2">
              <span className="text-sm font-medium text-fg-1">Comentário {i + 1}</span>
              <span className="text-xs text-fg-3">Ana Souza: o corpo rola enquanto o cabeçalho e o rodapé ficam fixos.</span>
            </div>
          ))}
        </Drawer>
      )}

      {confirm && (
        <Modal
          title="Arquivar esta tarefa?"
          onClose={() => setConfirm(false)}
          footer={
            <div className="flex justify-end gap-2">
              <button className={btn} onClick={() => setConfirm(false)}>
                Cancelar
              </button>
              <button className={primary} onClick={() => setConfirm(false)}>
                Arquivar
              </button>
            </div>
          }
        >
          <p className="text-sm text-fg-2">Ela some do quadro, mas pode ser restaurada depois.</p>
        </Modal>
      )}
    </div>
  );
}
