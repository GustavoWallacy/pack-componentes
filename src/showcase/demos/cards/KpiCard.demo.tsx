import { Activity, CreditCard, Users } from "lucide-react";
import { KpiCard } from "@/components/cards/KpiCard";

const series = [12, 14, 13, 18, 17, 22, 21, 26, 24, 30];

export default function KpiCardDemo() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      <KpiCard label="Receita" value="R$ 18.420" change={{ value: 8.4, unit: "%" }} series={series} icon={CreditCard} />
      <KpiCard label="Reembolsos" value="R$ 320" change={{ value: 2.1, unit: "%" }} lowerIsBetter tone="red" series={[...series].reverse()} />
      <KpiCard label="Taxa de conversão" shortLabel="Conv." value="38,2%" change={{ value: -0.6, unit: "pp" }} tone="green" icon={Activity} series={series} />
      <KpiCard label="Ranking" value="3º" suffix="de 24" change={{ value: 2, unit: "positions" }} detail="Faltam R$ 1.240 para o 2º" icon={Users} />
      <KpiCard label="Visitantes" value="12.408" change={{ value: 0, unit: "%" }} />
      <KpiCard label="Ticket médio" value="R$ 1.243.060" change={null} />
    </div>
  );
}
