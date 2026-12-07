import { HeatPill, type HeatBand } from "@/components/badges/HeatPill";

const rows: { name: string; rate: number }[] = [
  { name: "Ana Souza", rate: 34 },
  { name: "Bruno Lima", rate: 21 },
  { name: "Carla Mendes", rate: 12 },
  { name: "Diego Alves", rate: 4 },
];
// Your own rule decides the band; the pill only paints it.
const band = (r: number): HeatBand => (r >= 30 ? "excellent" : r >= 15 ? "good" : r >= 8 ? "warning" : "low");

export default function HeatPillDemo() {
  return (
    <table className="w-72 text-sm">
      <tbody>
        {rows.map((r) => (
          <tr key={r.name} className="border-b border-line-1">
            <td className="py-2 text-fg-1">{r.name}</td>
            <td className="py-2 text-right">
              <HeatPill band={band(r.rate)}>{r.rate}%</HeatPill>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
