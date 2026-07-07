import { Phone } from "lucide-react";

import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { TenantDetailsGrid } from "@/modules/landlord/components/tenants/tenant-details-grid";
import type { TenantWithContext } from "@/modules/landlord/types/tenant";
import { getInitials } from "@/modules/landlord/utils/format-date";

interface TenantListItemProps {
  tenant: TenantWithContext;
}

export function TenantListItem({ tenant }: TenantListItemProps) {
  return (
    <AccordionItem
      value={tenant.id}
      className="rounded-xl border px-4 shadow-sm transition-shadow hover:shadow-md"
    >
      <AccordionTrigger className="py-4 hover:no-underline">
        <div className="flex flex-1 flex-col gap-3 pr-4 text-left sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <Avatar className="size-10 shrink-0">
              <AvatarFallback className="bg-primary/10 text-primary">
                {getInitials(tenant.fullName)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{tenant.fullName}</p>
              <p className="flex items-center gap-1.5 truncate text-sm text-muted-foreground">
                <Phone className="size-3.5 shrink-0" />
                <span className="truncate">{tenant.phone}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">Room {tenant.roomNumber}</Badge>
            <Badge variant="secondary" className="capitalize">
              {tenant.gender}
            </Badge>
          </div>
        </div>
      </AccordionTrigger>

      <AccordionContent className="pb-4">
        <TenantDetailsGrid tenant={tenant} />
      </AccordionContent>
    </AccordionItem>
  );
}
