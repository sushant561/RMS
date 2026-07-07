import { AlertCircle, CheckCircle2, Clock } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DUMMY_COLLECTION_ALERTS } from "@/modules/landlord/data/dummy-collection-alerts";
import type { CollectionAlertType } from "@/modules/landlord/types/rent-collection";
import { cn } from "@/lib/utils";

const ALERT_CONFIG: Record<
  CollectionAlertType,
  { icon: typeof AlertCircle; borderClass: string; iconClass: string }
> = {
  danger: {
    icon: AlertCircle,
    borderClass: "border-l-red-500 bg-red-50/50 dark:bg-red-950/20",
    iconClass: "text-red-600",
  },
  warning: {
    icon: Clock,
    borderClass: "border-l-amber-500 bg-amber-50/50 dark:bg-amber-950/20",
    iconClass: "text-amber-600",
  },
  success: {
    icon: CheckCircle2,
    borderClass: "border-l-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20",
    iconClass: "text-emerald-600",
  },
};

export function CollectionAlerts() {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>Alerts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {DUMMY_COLLECTION_ALERTS.map((alert) => {
          const config = ALERT_CONFIG[alert.type];
          const Icon = config.icon;

          return (
            <div
              key={alert.id}
              className={cn(
                "flex items-start gap-3 rounded-lg border border-l-4 p-4",
                config.borderClass,
              )}
            >
              <Icon className={cn("mt-0.5 size-5 shrink-0", config.iconClass)} />
              <p className="text-sm font-medium">{alert.message}</p>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
