import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tenants | Rent Management System",
};

export default function TenantsPage() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <h2 className="text-2xl font-semibold tracking-tight">Tenants</h2>
      <p className="mt-2 text-sm text-muted-foreground">Coming soon</p>
    </div>
  );
}
