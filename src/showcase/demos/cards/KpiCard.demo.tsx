import { Activity, CreditCard, Users } from "lucide-react";
import { KpiCard } from "@/components/cards/KpiCard";

const series = [12, 14, 13, 18, 17, 22, 21, 26, 24, 30];

export default function KpiCardDemo() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      <KpiCard label="Revenue" value="$18,420" change={{ value: 8.4, unit: "%" }} series={series} icon={CreditCard} />
      <KpiCard label="Refunds" value="$320" change={{ value: 2.1, unit: "%" }} lowerIsBetter tone="red" series={[...series].reverse()} />
      <KpiCard label="Conversion rate" shortLabel="Conv." value="38.2%" change={{ value: -0.6, unit: "pp" }} tone="green" icon={Activity} series={series} />
      <KpiCard label="Rank" value="3rd" suffix="of 24" change={{ value: 2, unit: "positions" }} detail="$1,240 left to reach 2nd" icon={Users} />
      <KpiCard label="Visitors" value="12,408" change={{ value: 0, unit: "%" }} />
      <KpiCard label="Average basket" value="$1,243,060" change={null} />
    </div>
  );
}
