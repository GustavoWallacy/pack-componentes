import type { ReactNode } from "react";

export type CardProps = {
  /** Uppercase mono label at the top. */
  title?: string;
  /** Right side of the header (link, counter, selector). */
  action?: ReactNode;
  className?: string;
  children: ReactNode;
};

// Glass card: frosted glass over the background, --glass-border border, 6px
// radius. In themes without glass the tokens become solid colors. The glass
// (backdrop-filter) traps what is inside in its own layer: the card under the
// mouse/focus rises (z-10) so a tooltip or menu that crosses the edge does not
// end up behind the neighbor card.
export function Card({ title, action, className = "", children }: CardProps) {
  return (
    <section
      className={`relative flex min-w-0 flex-col gap-3 rounded-md border border-[color:var(--glass-border)] bg-glass p-card hover:z-10 focus-within:z-10 shadow-glass [backdrop-filter:var(--glass-blur)] ${className}`}
    >
      {(title || action) && (
        <header className="flex items-center justify-between gap-2">
          {title && <h2 className="label-micro">{title}</h2>}
          {action}
        </header>
      )}
      {children}
    </section>
  );
}
