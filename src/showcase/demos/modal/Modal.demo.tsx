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
        Open simple modal
      </button>
      <button className={btn} onClick={() => setRich(true)}>
        Open modal with icon, badge and footer
      </button>
      <p className="helper w-full">Esc, the backdrop or the close button dismiss. On phones it becomes a bottom sheet.</p>

      {simple && (
        <Modal title="Rename project" onClose={() => setSimple(false)}>
          <label className="flex flex-col gap-1 text-sm text-fg-2">
            Project name
            <input
              autoFocus
              defaultValue="Website redesign"
              className="rounded border border-[color:var(--line-2)] bg-surface-2 px-3 py-2 text-fg-1 outline-none focus-visible:shadow-focus"
            />
          </label>
        </Modal>
      )}

      {rich && (
        <Modal
          title="Website redesign"
          description="Owner: Alex Kim - updated 2 days ago"
          icon={
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-acento-soft text-acento-texto">
              <FolderKanban className="h-4 w-4" strokeWidth={1.5} />
            </span>
          }
          titleAction={
            <span className="mono rounded-full bg-surface-3 px-2 py-0.5 text-2xs text-fg-2">4/5 tasks</span>
          }
          actions={
            <button className="rounded px-2 py-1 text-xs text-fg-2 hover:bg-[color:var(--line-1)]">Share</button>
          }
          onClose={() => setRich(false)}
          footer={
            <div className="flex justify-end gap-2">
              <button className={btn} onClick={() => setRich(false)}>
                Cancel
              </button>
              <button className={primary} onClick={() => setRich(false)}>
                Save changes
              </button>
            </div>
          }
        >
          <p className="text-sm text-fg-2">
            Content scrolls inside the box when it gets taller than the screen. Add as many sections as you need.
          </p>
          {["Brief", "Wireframes", "Visual design", "Development", "QA"].map((t, i) => (
            <div key={t} className="flex items-center justify-between rounded-md border border-[color:var(--line-1)] px-3 py-2">
              <span className="text-sm text-fg-1">{t}</span>
              <span className="mono text-xs text-fg-3">{i < 4 ? "Done" : "In progress"}</span>
            </div>
          ))}
        </Modal>
      )}
    </div>
  );
}
