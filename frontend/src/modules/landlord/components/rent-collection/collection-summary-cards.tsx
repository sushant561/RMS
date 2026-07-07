import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  Clock,
  IndianRupee,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DUMMY_COLLECTION_SUMMARY } from "@/modules/landlord/data/dummy-collection-summary";
import { formatCurrency } from "@/modules/landlord/utils/format-currency";
import { cn } from "@/lib/utils";

interface SummaryCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: { value: string; positive: boolean };
}

function SummaryCard({ label, value, icon: Icon, trend }: SummaryCardProps) {
  return (
    <Card className="transition-shadow duration-200 hover:shadow-md">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
        <div className="rounded-lg bg-primary/10 p-2 text-primary">
          <Icon className="size-4" />
        </div>
      </CardHeader>
      <CardContent className="space-y-1">
        <p className="text-2xl font-bold tracking-tight">{value}</p>
        {trend ? (
          <p
            className={cn(
              "text-xs font-medium",
              trend.positive ? "text-emerald-600" : "text-red-600",
            )}
          >
            {trend.value}
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}

export function CollectionSummaryCards() {
  const summary = DUMMY_COLLECTION_SUMMARY;

  const cards: SummaryCardProps[] = [
    {
      label: "Net Collection",
      value: formatCurrency(summary.netCollection),
      icon: Wallet,
      trend: summary.trends.netCollection,
    },
    {
      label: "Current Month Collection",
      value: formatCurrency(summary.currentMonthCollection),
      icon: IndianRupee,
      trend: summary.trends.currentMonthCollection,
    },
    {
      label: "Pending Collection",
      value: formatCurrency(summary.pendingCollection),
      icon: Clock,
    },
    {
      label: "Overdue Amount",
      value: formatCurrency(summary.overdueAmount),
      icon: AlertTriangle,
      trend: summary.trends.overdueAmount,
    },
    {
      label: "Paid Tenants (Current Month)",
      value: `${summary.paidTenants} / ${summary.totalTenants}`,
      icon: UserCheck,
    },
    {
      label: "Due Tenants (Current Month)",
      value: String(summary.dueTenants),
      icon: Users,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => (
        <SummaryCard key={card.label} {...card} />
      ))}
    </div>
  );
}
