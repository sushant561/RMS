import { PAYMENT_METHOD_LABELS } from "@/modules/landlord/constants/rent-collection";
import type { PaymentHistoryEntry } from "@/modules/landlord/types/rent-collection";
import { formatCurrency } from "@/modules/landlord/utils/format-currency";

interface PaymentTimelineProps {
  history: PaymentHistoryEntry[];
}

export function PaymentTimeline({ history }: PaymentTimelineProps) {
  return (
    <div className="space-y-4">
      {history.map((entry, index) => (
        <div key={entry.id} className="relative flex gap-4 pl-4">
          <div className="absolute left-0 top-2 flex h-full flex-col items-center">
            <div className="size-2 rounded-full bg-primary" />
            {index < history.length - 1 ? (
              <div className="mt-1 w-px flex-1 bg-border" />
            ) : null}
          </div>
          <div className="min-w-0 flex-1 space-y-1 pb-4">
            <p className="text-sm font-medium">{entry.period}</p>
            <p className="text-sm text-muted-foreground">
              Paid {formatCurrency(entry.amount)} via {PAYMENT_METHOD_LABELS[entry.paymentMethod]}
              {entry.lateFee ? ` (${formatCurrency(entry.lateFee)} Late Fee)` : ""}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
