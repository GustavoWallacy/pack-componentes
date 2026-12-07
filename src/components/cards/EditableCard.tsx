import type { ReactNode } from "react";
import { Pencil } from "lucide-react";

// Different delay per card so they do not shake in unison (literal classes).
const DELAYS = ["[animation-delay:0ms]", "[animation-delay:-110ms]", "[animation-delay:-220ms]", "[animation-delay:-330ms]"];

export type EditableCardProps = {
  /** Edit mode on. When off, the card is returned as is. */
  editing: boolean;
  /** Card name for screen readers ("Edit Revenue"). */
  label: string;
  onEdit: () => void;
  /** Wide card (chart, table): shakes less. */
  wide?: boolean;
  /** Position in the grid; varies the animation delay. */
  index?: number;
  /** The card whose options panel is open: stops shaking (your panel can keep it above the overlay). */
  active?: boolean;
  /** Prefix of the accessible name of the edit button. */
  editLabel?: string;
  children: ReactNode;
};

// Card in "edit mode" (inspired by phone home-screen icons while editing).
// Outside the mode it returns the card as is. In the mode the card shakes
// (keyframes `treme` / `treme-leve` from base.css), gets a dashed outline and a
// pencil badge in the corner, and a click opens its options (the content
// inside gets no click). The active one (panel open) stops shaking.
export function EditableCard({ editing, label, onEdit, wide, index = 0, active, editLabel = "Editar", children }: EditableCardProps) {
  if (!editing) return <>{children}</>;
  return (
    <div
      data-card-editing={active || undefined}
      className={`relative flex min-w-0 scroll-mt-20 flex-col [&>*]:flex-1 ${
        active ? "" : wide ? "animate-[treme-leve_420ms_ease-in-out_infinite]" : "animate-[treme_300ms_ease-in-out_infinite]"
      } motion-reduce:animate-none ${DELAYS[index % DELAYS.length]}`}
    >
      {children}
      <button
        type="button"
        onClick={onEdit}
        data-opens-editor
        aria-label={`${editLabel} ${label}`}
        className="absolute inset-0 z-10 rounded-md outline-dashed outline-2 outline-offset-2 outline-[color:var(--accent-color)] focus-visible:shadow-focus focus-visible:outline-none"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -left-2 -top-2 z-20 flex h-6 w-6 items-center justify-center rounded-full bg-acento text-acento-sobre shadow-md"
      >
        <Pencil className="h-3 w-3" strokeWidth={2} />
      </span>
    </div>
  );
}
