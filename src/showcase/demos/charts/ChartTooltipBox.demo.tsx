import { ChartTooltipBox } from "@/components/charts/ChartTooltipBox";

export default function ChartTooltipBoxDemo() {
  return (
    <div className="flex flex-wrap items-start gap-6">
      <ChartTooltipBox
        title="October 7 (Wednesday)"
        lines={[
          { label: "Sales", value: "$1,592.73", color: "var(--series-1)", delta: { text: "+120 vs avg", positive: true } },
          { label: "Previous month", value: "$1,310.00", color: "var(--fg-3)" },
        ]}
      />
      <ChartTooltipBox
        title="Web"
        color="var(--series-2)"
        lines={[
          { label: "Visits", value: "4,210" },
          { label: "Orders", value: "313" },
          { label: "Share", value: "43.1%", delta: { text: "-0.6pp", positive: false } },
        ]}
      />
    </div>
  );
}
