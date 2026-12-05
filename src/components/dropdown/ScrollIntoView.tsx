import { useEffect, useRef, type ReactNode } from "react";

/**
 * Popover content that, on mount, scrolls whatever contains it until it is
 * fully visible. Inside a scrolling modal a calendar would otherwise open cut
 * off at the bottom; outside one, the page scrolls. It waits for the Popover
 * entrance animation so it measures the final size.
 */
export function ScrollIntoView({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const id = window.setTimeout(() => ref.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }), 180);
    return () => window.clearTimeout(id);
  }, []);
  return <div ref={ref}>{children}</div>;
}
