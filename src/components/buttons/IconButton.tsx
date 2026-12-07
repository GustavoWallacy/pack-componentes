import type { LucideIcon } from "lucide-react";
import { Tooltip } from "@/components/tooltip/Tooltip";
import { cn } from "@/lib/utils";

export type IconButtonProps = {
  icon: LucideIcon;
  /** Goes into aria-label and the tooltip: the button has no visible text. */
  label: string;
  /** Corner counter (e.g. unread notifications). 0 or undefined = nothing. */
  count?: number;
  onClick?: () => void;
  className?: string;
};

/** Icon-only button: 32px on desktop, 40px on mobile (touch target), with a tooltip showing the label. */
export function IconButton({ icon: Icon, label, count, onClick, className }: IconButtonProps) {
  const button = (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-fg-2 transition-colors duration-120 ease-ds hover:bg-[color:var(--line-1)] hover:text-fg-1 focus-visible:shadow-focus focus-visible:outline-none max-[949px]:h-10 max-[949px]:w-10",
        className,
      )}
    >
      <Icon className="h-4 w-4" strokeWidth={1.5} />
      {!!count && (
        <span className="mono absolute -right-1 -top-1 min-w-4 rounded-full bg-acento px-1 text-center text-2xs font-semibold leading-4 text-acento-sobre max-[949px]:right-0 max-[949px]:top-0">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </button>
  );
  return <Tooltip text={label}>{button}</Tooltip>;
}
