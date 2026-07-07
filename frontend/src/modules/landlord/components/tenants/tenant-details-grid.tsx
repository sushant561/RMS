import type { Tenant } from "@/modules/landlord/types/tenant";
import { formatDate } from "@/modules/landlord/utils/format-date";

interface TenantDetailsGridProps {
  tenant: Tenant;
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

export function TenantDetailsGrid({ tenant }: TenantDetailsGridProps) {
  return (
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
  );
}
