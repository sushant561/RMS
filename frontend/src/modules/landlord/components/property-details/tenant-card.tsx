import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Tenant } from "@/modules/landlord/types/tenant";
import { formatDate, getInitials } from "@/modules/landlord/utils/format-date";
import { cn } from "@/lib/utils";

interface TenantCardProps {
  tenant: Tenant;
  className?: string;
}

const TENANT_FIELDS = [
  { key: "phone" as const, label: "Phone Number" },
  { key: "alternatePhone" as const, label: "Alternate Phone Number" },
  { key: "moveInDate" as const, label: "Move-in (Shifting) Date", format: formatDate },
  {
    key: "defaultDueDate" as const,
    label: "Default Monthly Due Date",
    format: (value: number) => `${value}${getDaySuffix(value)} of every month`,
  },
  { key: "aadhaarNumber" as const, label: "Aadhaar Number" },
  { key: "fatherName" as const, label: "Father's Name" },
];

function getDaySuffix(day: number): string {
  if (day >= 11 && day <= 13) {
    return "th";
  }

  switch (day % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

export function TenantCard({ tenant, className }: TenantCardProps) {
  return (
    <Card
      className={cn(
        "transition-shadow duration-200 hover:shadow-md",
        className,
      )}
    >
      <CardHeader className="flex flex-row items-center gap-3 space-y-0 pb-3">
        <Avatar className="size-10">
          <AvatarFallback className="bg-primary/10 text-primary">
            {getInitials(tenant.fullName)}
          </AvatarFallback>
        </Avatar>
        <div>
          <CardTitle className="text-base">{tenant.fullName}</CardTitle>
          <p className="text-xs capitalize text-muted-foreground">{tenant.gender}</p>
        </div>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {TENANT_FIELDS.map((field) => {
            const rawValue = tenant[field.key];
            const value =
              "format" in field && field.format
                ? field.format(rawValue as never)
                : String(rawValue);

            return (
              <div key={field.key} className="space-y-1">
                <dt className="text-xs text-muted-foreground">{field.label}</dt>
                <dd className="text-sm font-medium">{value}</dd>
              </div>
            );
          })}
        </dl>
      </CardContent>
    </Card>
  );
}
