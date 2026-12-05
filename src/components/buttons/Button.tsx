import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "destructive";

export type ButtonProps = {
  variant?: ButtonVariant;
  icon?: LucideIcon;
  onClick?: () => void;
  disabled?: boolean;
  /** On mobile, grows to fill the rest of the row (e.g. a primary action pinned to the footer). */
  fullOnMobile?: boolean;
  className?: string;
  children: ReactNode;
};

// One literal class string per variant (the build cannot see classes assembled
// at runtime). The primary variant uses the theme accent.
const VARIANT: Record<ButtonVariant, string> = {
  primary: "border-transparent bg-acento text-acento-sobre hover:opacity-90",
  secondary: "border-[color:var(--line-2)] bg-surface-3 text-fg-1 hover:bg-surface-4",
  outline: "border-[color:var(--line-2)] bg-transparent text-fg-1 hover:bg-[color:var(--line-1)]",
  ghost: "border-transparent bg-transparent text-fg-2 hover:bg-[color:var(--line-1)] hover:text-fg-1",
  destructive: "border-transparent bg-down text-acento-sobre hover:opacity-90",
};

/**
 * Text button, 5 variants: 32px tall, control radius, 12px / weight 500 text,
 * optional 1.5px-stroke Lucide icon on the left. Grows to 40px on mobile
 * (touch target). Icon-only buttons use `IconButton`.
 */
export function Button({ variant = "primary", icon: Icon, onClick, disabled, fullOnMobile, className, children }: ButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex h-8 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded border px-3 text-xs font-medium transition-colors duration-120 ease-ds focus-visible:shadow-focus focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 max-[949px]:h-10",
        fullOnMobile && "max-[949px]:flex-1",
        VARIANT[variant],
        className,
      )}
    >
      {Icon && <Icon aria-hidden className="h-3.5 w-3.5" strokeWidth={1.5} />}
      {children}
    </button>
  );
}
