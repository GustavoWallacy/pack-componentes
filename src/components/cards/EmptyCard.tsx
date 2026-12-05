import { Card } from "./Card";

export type EmptyCardProps = {
  title: string;
  /** Message shown in the body. */
  message?: string;
};

/** Card the user chose that has no data in the period; the message asks for another choice. */
export function EmptyCard({ title, message = "No data for this period. Pick another card." }: EmptyCardProps) {
  return (
    <Card title={title}>
      <p className="text-sm text-fg-3">{message}</p>
    </Card>
  );
}
