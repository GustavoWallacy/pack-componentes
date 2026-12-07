import { CalendarHeatmap, type HeatmapDay } from "@/components/charts/CalendarHeatmap";
import { Card } from "@/components/cards/Card";

const until = "2026-12-05";
const count = 182;

// Deterministic fictional activity: a pseudo-random value per day.
function makeDays(): HeatmapDay[] {
  const end = new Date(2026, 11, 5);
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(end.getFullYear(), end.getMonth(), end.getDate() - i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const weekend = d.getDay() === 0 || d.getDay() === 6;
    const seed = (i * 2654435761) % 11;
    return { date: iso, value: weekend ? (seed > 8 ? 1 : 0) : seed > 2 ? seed - 2 : 0 };
  });
}

export default function CalendarHeatmapDemo() {
  const days = makeDays();
  return (
    <div className="flex flex-col gap-4">
      <Card title="Tarefas concluídas por dia" className="min-h-[360px]">
        <CalendarHeatmap
          days={days}
          until={until}
          count={count}
          unit={["tarefa", "tarefas"]}
          label="Tarefas concluídas por dia"
          extras={[{ label: "Criadas", value: "96" }]}
        />
      </Card>
      <Card title="Histórico vazio">
        <CalendarHeatmap days={[]} until={until} count={90} unit={["tarefa", "tarefas"]} label="Tarefas concluídas por dia" />
      </Card>
    </div>
  );
}
