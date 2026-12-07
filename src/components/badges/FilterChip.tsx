import { X } from "lucide-react";
import { Tooltip } from "@/components/tooltip/Tooltip";

export type FilterChipProps = {
  /** Dimension name (e.g. "Category"). */
  label: string;
  /** Already formatted value (e.g. "Books", "10/16", "8pm"). */
  value: string;
  onRemove: () => void;
};

/**
 * Removable chip for an active filter (a pill with an X): sits below the
 * filter bar or in a detail header; the whole chip is the touch target.
 */
export function FilterChip({ label, value, onRemove }: FilterChipProps) {
  const chip = (
    <button
      type="button"
      onClick={onRemove}
      className="group inline-flex h-6 max-w-full shrink-0 items-center gap-1.5 rounded-full border border-acento bg-acento-soft pl-2.5 pr-1.5 text-2xs text-acento-texto transition-colors duration-120 hover:border-[color:var(--semantic-down)] hover:bg-down-soft hover:text-down focus-visible:shadow-focus focus-visible:outline-none max-[949px]:h-8"
    >
      <span className="text-fg-2 group-hover:text-down">{label}:</span>
      <span className="min-w-0 truncate font-medium">{value}</span>
      <X className="h-3 w-3 shrink-0 opacity-70" strokeWidth={1.8} />
    </button>
  );
  return <Tooltip text={`Remover ${label}: ${value}`}>{chip}</Tooltip>;
}
