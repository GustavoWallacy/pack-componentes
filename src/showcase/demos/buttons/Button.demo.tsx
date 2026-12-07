import { Plus, Trash2 } from "lucide-react";
import { Button, type ButtonVariant } from "@/components/buttons/Button";

const variants: ButtonVariant[] = ["primary", "secondary", "outline", "ghost", "destructive"];
const LABELS: Record<ButtonVariant, string> = { primary: "Primário", secondary: "Secundário", outline: "Contorno", ghost: "Discreto", destructive: "Destrutivo" };

export default function ButtonDemo() {
  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-wrap items-center gap-3">
        {variants.map((v) => (
          <Button key={v} variant={v}>
            {LABELS[v]}
          </Button>
        ))}
      </section>
      <section className="flex flex-wrap items-center gap-3">
        <Button icon={Plus}>Nova tarefa</Button>
        <Button variant="destructive" icon={Trash2}>
          Excluir
        </Button>
        <Button variant="secondary" disabled>
          Desabilitado
        </Button>
      </section>
      <section className="flex max-w-sm gap-2">
        <Button variant="outline">Cancelar</Button>
        <Button fullOnMobile>Salvar alterações</Button>
      </section>
    </div>
  );
}
