import { AlertCircle, CalendarCheck, IndianRupee, Wallet } from "lucide-react";

import { StatCard } from "@/modules/landlord/components/dashboard/stat-card";
import type { PropertyAccountSummary } from "@/modules/landlord/types/property";
import { formatCurrency } from "@/modules/landlord/utils/format-currency";

interface AccountSummaryProps {
  accountSummary: PropertyAccountSummary;
}

const ACCOUNT_CONFIG = [
  {
    key: "netCollectedAmount" as const,
    label: "Net Collected Amount",
    icon: Wallet,
    format: (value: number) => formatCurrency(value),
  },
  {
    key: "thisMonthCollection" as const,
    label: "This Month Collection",
    icon: IndianRupee,
    format: (value: number) => formatCurrency(value),
  },
  {
    key: "paidTenantsCount" as const,
    label: "Total Paid Tenants (Current Month)",
    icon: CalendarCheck,
    format: (value: number) => value.toLocaleString("en-IN"),
  },
  {
    key: "dueTenantsCount" as const,
    label: "Due Tenants (Current Month)",
    icon: AlertCircle,
    format: (value: number) => value.toLocaleString("en-IN"),
  },
];

export function AccountSummary({ accountSummary }: AccountSummaryProps) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Account Summary</h2>
        <p className="text-sm text-muted-foreground">
          Financial overview for this property.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {ACCOUNT_CONFIG.map((config) => (
          <StatCard
            key={config.key}
            label={config.label}
            value={config.format(accountSummary[config.key])}
            icon={config.icon}
          />
        ))}
      </div>
    </section>
  );
}
