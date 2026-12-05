import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, LogOut } from "lucide-react";
import { useDropdownAnimation } from "@/components/dropdown/dropdownAnimation";

export interface UserMenuProps {
  name: string;
  /** Ready-made role label (e.g. "ADMIN", "EDITOR"). */
  role: string;
  email?: string;
  onSignOut: () => void;
  /** Text of the sign-out item. */
  signOutLabel?: string;
  /** Accessible name of the avatar button (default: "Account menu for <name>"). */
  accountLabel?: string;
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

// Signed-in user at the right corner of the Topbar: avatar (+ name and role on
// desktop) that opens a menu with the identity and the sign-out action, using
// the pack's standard dropdown animation (dropdownAnimation.ts).
export function UserMenu({ name, role, email, onSignOut, signOutLabel = "Sign out", accountLabel }: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const { box, option } = useDropdownAnimation();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={accountLabel ?? `Account menu for ${name}`}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded py-1 pl-1 pr-2 transition-colors duration-120 ease-ds hover:bg-[color:var(--line-1)] focus-visible:shadow-focus focus-visible:outline-none max-[949px]:p-1"
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-acento-soft text-xs font-semibold text-acento-texto max-[949px]:h-8 max-[949px]:w-8">
          {initials(name)}
        </span>
        <span className="flex flex-col items-start leading-tight max-[949px]:hidden">
          <span className="text-sm font-medium text-fg-1">{name}</span>
          <span className="mono text-2xs uppercase tracking-wide text-fg-3">{role}</span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-fg-3 transition-transform duration-200 ease-ds max-[949px]:hidden ${open ? "rotate-180" : ""}`}
          strokeWidth={1.5}
        />
      </button>

      {open && <div aria-hidden className="fixed inset-0 z-40" onClick={() => setOpen(false)} />}
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            {...box}
            role="menu"
            className="absolute right-0 top-full z-50 mt-1.5 w-60 origin-top-right rounded-md border bg-surface-2 p-1 shadow-lg"
          >
            <motion.div {...option(0)} className="flex flex-col gap-0.5 px-2.5 py-2">
              <span className="truncate text-sm font-medium text-fg-1">{name}</span>
              {email && <span className="truncate text-xs text-fg-3">{email}</span>}
              <span className="label-micro mt-1">{role}</span>
            </motion.div>
            <div aria-hidden className="my-1 h-px bg-[color:var(--line-1)]" />
            <motion.button
              {...option(1)}
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                onSignOut();
              }}
              className="flex w-full items-center gap-2 rounded px-2.5 py-2 text-sm text-fg-2 transition-colors duration-120 ease-ds hover:bg-[color:var(--line-1)] hover:text-fg-1 max-[949px]:py-3"
            >
              <LogOut className="h-4 w-4" strokeWidth={1.5} />
              {signOutLabel}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
