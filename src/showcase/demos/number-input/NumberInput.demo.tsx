import { useState } from "react";
import { NumberInput } from "@/components/number-input/NumberInput";

export default function NumberInputDemo() {
  const [discount, setDiscount] = useState(15);
  const [qty, setQty] = useState(3);
  const [budget, setBudget] = useState(1250000);
  return (
    <div className="flex flex-wrap items-center gap-6">
      <NumberInput label="Desconto" value={discount} onChange={setDiscount} suffix="%" />
      <NumberInput label="Quantidade" value={qty} onChange={setQty} min={1} max={10} />
      <NumberInput label="Orçamento" value={budget} onChange={setBudget} min={0} max={9999999} step={50000} width="long" />
      <NumberInput label="Bloqueado" value={40} onChange={() => {}} suffix="%" disabled />
    </div>
  );
}
