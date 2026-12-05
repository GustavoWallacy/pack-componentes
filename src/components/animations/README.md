# enterAnimation

Logic only: "animate on entry, then switch off" for chart-like components.

Re-running 5+ chart animations of 600-900 ms every time a filter or a
cross-filter click changes the data is what makes a dashboard lag. The page
calls `useAnimateOnEnter` ONCE; it returns `true` for about 1.1 s after mount
(once `ready` is true) and `false` afterwards. Pass the result to the `animate`
prop of each chart. `CHART_ANIMATION` holds the timing to give Recharts so the
animation ends before that window closes.

## Files to copy

- `enterAnimation.ts`

## Dependencies

`react` only.

## Usage

```tsx
import { useAnimateOnEnter, CHART_ANIMATION } from "@/components/animations/enterAnimation";

function Dashboard({ data, isLoading }) {
  const animate = useAnimateOnEnter(!isLoading); // call once, at page level
  return (
    <>
      <AreaChart data={data.a} animate={animate} />
      <DonutChart data={data.b} animate={animate} />
    </>
  );
}

// In a Recharts series:
<Area isAnimationActive={animate} {...CHART_ANIMATION} />
```

## API

| Export | Type | Notes |
|---|---|---|
| `useAnimateOnEnter(ready = true)` | `(boolean) => boolean` | `ready`: data is already there (e.g. `!isLoading`). The window starts when it becomes true. |
| `CHART_ANIMATION` | `{ animationBegin: 100, animationDuration: 900 }` | Spread into Recharts series props. Ends before the 1.1 s window closes. |

## Accessibility

Pair it with your own `prefers-reduced-motion` handling if a chart animates
through CSS; this hook only decides *when* to animate.

No preview of its own (logic file): see the charts that use it.
