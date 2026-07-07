import type { Metadata } from "next";

import { TenantListView } from "@/modules/landlord/components/tenants/tenant-list-view";

export const metadata: Metadata = {
  title: "Tenants | Rent Management System",
};

export default function TenantsPage() {
  return <TenantListView />;
}
