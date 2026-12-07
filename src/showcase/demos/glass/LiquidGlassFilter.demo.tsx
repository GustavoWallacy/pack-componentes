import { LiquidGlassFilter } from "@/components/glass/LiquidGlassFilter";
import { LIQUID_GLASS_MATERIAL } from "@/components/glass/liquidGlassStyles";
import "@/components/glass/glass-themes.css";
import { cn } from "@/lib/utils";

const labels = ["Visão geral", "Relatórios", "Configurações"];

export default function LiquidGlassFilterDemo() {
  return (
    <div
      className="relative flex min-h-[320px] flex-wrap content-center items-center justify-center gap-4 overflow-hidden rounded-lg p-8 max-sm:p-4"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 30%, #6366f1 0 18%, transparent 19%), radial-gradient(circle at 75% 65%, #f59e0b 0 16%, transparent 17%), linear-gradient(135deg, #0ea5e9, #8b5cf6)",
      }}
    >
      <LiquidGlassFilter />
      {labels.map((label) => (
        <button
          key={label}
          className={cn(LIQUID_GLASS_MATERIAL, "whitespace-nowrap rounded-full px-6 py-3 text-md font-medium text-fg-1 max-sm:px-4 max-sm:py-2.5")}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
