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
      <Row title="Medium, 72%">
        <ProgressBar name="Monthly goal" fraction={0.72} label="72%" />
      </Row>
      <Row title="Medium, 30% (label on the track)">
        <ProgressBar name="Monthly goal" fraction={0.3} label="30%" />
      </Row>
      <Row title="Complete (above 100% stays full)">
        <ProgressBar name="Monthly goal" fraction={1.15} label="115%" />
      </Row>
      <Row title="Thin (sm), text outside">
        <ProgressBar name="Storage used" fraction={0.45} label="45%" size="sm" />
      </Row>
      <Row title="Without label, no animation">
        <ProgressBar name="Upload" fraction={0.6} animate={false} />
      </Row>
    </div>
  );
}
