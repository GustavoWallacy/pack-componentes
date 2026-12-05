import { useEffect, useState } from "react";

// Charts animate only on ENTRY - when the page opens, already with data - and
// then switch the animation off. Why: every cross-filter click swaps the data
// of ALL cards, and re-running 5+ animations of 600-900 ms on each click is
// what makes a page lag. The page calls the hook ONCE and passes the result to
// the `animate` prop of each chart (AreaChart, DonutChart). `ready` = data is
// already there (e.g. `!isLoading`). BarChart already animates only on entry by itself.
const ENTER_WINDOW_MS = 1100;

// Entry animation timing of the Recharts-based charts: starts after 100 ms and
// lasts 900 ms - it ends before the window above closes. With Recharts'
// defaults (up to 400 ms of delay + 1500 ms) the window would cut the
// animation halfway and the chart would jump to its final state.
export const CHART_ANIMATION = { animationBegin: 100, animationDuration: 900 } as const;

export function useAnimateOnEnter(ready = true): boolean {
  const [animate, setAnimate] = useState(true);
  useEffect(() => {
    if (!ready || !animate) return;
    const t = setTimeout(() => setAnimate(false), ENTER_WINDOW_MS);
    return () => clearTimeout(t);
  }, [ready, animate]);
  return animate;
}
