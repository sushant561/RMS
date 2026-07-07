"use client";

import { useEffect, useMemo, useState } from "react";

import { PropertyTenantGroupSection } from "@/modules/landlord/components/tenants/property-tenant-group";
import { TenantListSkeleton } from "@/modules/landlord/components/tenants/tenant-list-skeleton";
import { LOADING_DELAY_MS } from "@/modules/landlord/constants/dashboard";
import {
  getAllTenantsGroupedByProperty,
  getTotalTenantCount,
} from "@/modules/landlord/utils/get-all-tenants";

export function TenantListView() {
  const [isLoading, setIsLoading] = useState(true);

  const tenantGroups = useMemo(() => getAllTenantsGroupedByProperty(), []);
  const totalTenants = getTotalTenantCount(tenantGroups);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, LOADING_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <TenantListSkeleton />;
  }

  if (tenantGroups.length === 0) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-semibold tracking-tight">No Tenants Found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          There are no tenants across your properties yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Tenants</h2>
        <p className="text-sm text-muted-foreground">
          {totalTenants} tenant{totalTenants === 1 ? "" : "s"} across{" "}
          {tenantGroups.length} propert{tenantGroups.length === 1 ? "y" : "ies"}
        </p>
      </div>

      <div className="space-y-10">
        {tenantGroups.map((group) => (
          <PropertyTenantGroupSection key={group.propertyId} group={group} />
        ))}
      </div>
    </div>
  );
}
