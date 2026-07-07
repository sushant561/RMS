import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TenantDetailsGrid } from "@/modules/landlord/components/tenants/tenant-details-grid";
import type { Tenant } from "@/modules/landlord/types/tenant";
import { getInitials } from "@/modules/landlord/utils/format-date";
import { cn } from "@/lib/utils";

interface TenantCardProps {
  tenant: Tenant;
  className?: string;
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
        <TenantDetailsGrid tenant={tenant} />
      </CardContent>
    </Card>
  );
}
