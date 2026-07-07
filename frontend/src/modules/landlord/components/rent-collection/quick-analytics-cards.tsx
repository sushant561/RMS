import type { LucideIcon } from "lucide-react";
import { CalendarDays, CalendarRange, IndianRupee, Sun } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DUMMY_QUICK_ANALYTICS } from "@/modules/landlord/data/dummy-quick-analytics";
import { formatCurrency } from "@/modules/landlord/utils/format-currency";

interface QuickCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
}

function QuickCard({ label, value, icon: Icon }: QuickCardProps) {
  return (
    <Card className="transition-shadow duration-200 hover:shadow-md">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
        <Icon className="size-4 text-primary" />
      </CardHeader>
      <CardContent>
        <p className="text-xl font-bold tracking-tight">{value}</p>
      </CardContent>
    </Card>
  );
}

export function QuickAnalyticsCards() {
  const analytics = DUMMY_QUICK_ANALYTICS;

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Quick Analytics</h2>
        <p className="text-sm text-muted-foreground">
          Snapshot of recent collection performance.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <QuickCard
          label="Today's Collection"
          value={formatCurrency(analytics.today)}
          icon={Sun}
        />
        <QuickCard
          label="This Week Collection"
          value={formatCurrency(analytics.thisWeek)}
          icon={CalendarDays}
        />
        <QuickCard
          label="This Month Collection"
          value={formatCurrency(analytics.thisMonth)}
          icon={IndianRupee}
        />
        <QuickCard
          label="Last Month Collection"
          value={formatCurrency(analytics.lastMonth)}
          icon={CalendarRange}
        />
      </div>
    </section>
  );
}
