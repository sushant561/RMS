import { DashboardShell } from "@/modules/landlord/components/layout/dashboard-shell";

export default function LandlordLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <DashboardShell>{children}</DashboardShell>;
}
