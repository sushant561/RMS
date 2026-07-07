import type { Metadata } from "next";

import { LandlordDashboard } from "@/modules/landlord/components/dashboard/landlord-dashboard";

export const metadata: Metadata = {
  title: "Dashboard | Rent Management System",
  description: "Landlord dashboard overview for rental portfolio management",
};

export default function LandlordDashboardPage() {
  return <LandlordDashboard />;
}
