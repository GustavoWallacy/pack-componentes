import { ProgressBar } from "@/components/progress/ProgressBar";

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="label-micro">{title}</span>
      {children}
    </div>
  );
}

export default function ProgressBarDemo() {
  return (
    <div className="flex max-w-md flex-col gap-6">
      <Row title="Média, 72%">
        <ProgressBar name="Meta mensal" fraction={0.72} label="72%" />
      </Row>
      <Row title="Média, 30% (texto sobre a trilha)">
        <ProgressBar name="Meta mensal" fraction={0.3} label="30%" />
      </Row>
      <Row title="Completa (acima de 100% fica cheia)">
        <ProgressBar name="Meta mensal" fraction={1.15} label="115%" />
      </Row>
      <Row title="Fina (sm), texto fora">
        <ProgressBar name="Armazenamento usado" fraction={0.45} label="45%" size="sm" />
      </Row>
      <Row title="Sem texto, sem animação">
        <ProgressBar name="Envio" fraction={0.6} animate={false} />
      </Row>
    </div>
  );
}
