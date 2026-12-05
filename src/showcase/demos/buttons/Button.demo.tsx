import { Plus, Trash2 } from "lucide-react";
import { Button, type ButtonVariant } from "@/components/buttons/Button";

const variants: ButtonVariant[] = ["primary", "secondary", "outline", "ghost", "destructive"];

export default function ButtonDemo() {
  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-wrap items-center gap-3">
        {variants.map((v) => (
          <Button key={v} variant={v}>
            {v}
          </Button>
        ))}
      </section>
      <section className="flex flex-wrap items-center gap-3">
        <Button icon={Plus}>New task</Button>
        <Button variant="destructive" icon={Trash2}>
          Delete
        </Button>
        <Button variant="secondary" disabled>
          Disabled
        </Button>
      </section>
      <section className="flex max-w-sm gap-2">
        <Button variant="outline">Cancel</Button>
        <Button fullOnMobile>Save changes</Button>
      </section>
    </div>
  );
}
