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
        Open medium drawer
      </button>
      <button className={btn} onClick={() => setWidth("wide")}>
        Open wide drawer
      </button>
      <p className="helper w-full">
        The footer button opens a Modal on top: Esc closes only the Modal first, then the drawer.
      </p>

      {width && (
        <Drawer
          title="Task details"
          subtitle="Design review - Website redesign"
          width={width}
          onClose={() => setWidth(null)}
          footer={
            <>
              <button className={btn} onClick={() => setConfirm(true)}>
                Archive
              </button>
              <button className={primary} onClick={() => setWidth(null)}>
                Done
              </button>
            </>
          }
        >
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className="flex flex-col gap-0.5 rounded-md border border-[color:var(--line-1)] px-3 py-2">
              <span className="text-sm font-medium text-fg-1">Comment {i + 1}</span>
              <span className="text-xs text-fg-3">Alex Kim: the body scrolls while header and footer stay fixed.</span>
            </div>
          ))}
        </Drawer>
      )}

      {confirm && (
        <Modal
          title="Archive this task?"
          onClose={() => setConfirm(false)}
          footer={
            <div className="flex justify-end gap-2">
              <button className={btn} onClick={() => setConfirm(false)}>
                Cancel
              </button>
              <button className={primary} onClick={() => setConfirm(false)}>
                Archive
              </button>
            </div>
          }
        >
          <p className="text-sm text-fg-2">It will disappear from the board but can be restored later.</p>
        </Modal>
      )}
    </div>
  );
}
