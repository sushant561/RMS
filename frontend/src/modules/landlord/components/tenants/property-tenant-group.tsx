import { Building2 } from "lucide-react";

import { Accordion } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { TenantListItem } from "@/modules/landlord/components/tenants/tenant-list-item";
import type { PropertyTenantGroup } from "@/modules/landlord/types/tenant";

interface PropertyTenantGroupSectionProps {
  group: PropertyTenantGroup;
}

export function PropertyTenantGroupSection({
  group,
}: PropertyTenantGroupSectionProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Building2 className="size-4" />
        </div>
        <div>
          <h3 className="text-lg font-semibold tracking-tight">{group.propertyName}</h3>
          <p className="text-sm text-muted-foreground">
            {group.tenants.length} tenant{group.tenants.length === 1 ? "" : "s"}
          </p>
        </div>
      </div>

      <Separator />

      <Accordion type="multiple" className="space-y-3">
        {group.tenants.map((tenant) => (
          <TenantListItem key={tenant.id} tenant={tenant} />
        ))}
      </Accordion>
    </section>
  );
}
