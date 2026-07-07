import {
  Building2,
  CreditCard,
  FileText,
  History,
  LayoutDashboard,
  Settings,
  Users,
} from "lucide-react";

import { PROPERTIES_SECTION_ID } from "@/modules/landlord/constants/dashboard";
import type { NavItem } from "@/modules/landlord/types/dashboard";

export const LANDLORD_NAV_ITEMS: NavItem[] = [
  {
    title: "Dashboard",
    href: "/landlord",
    icon: LayoutDashboard,
  },
  {
    title: "Properties",
    href: "/landlord",
    icon: Building2,
    scrollToId: PROPERTIES_SECTION_ID,
  },
  {
    title: "Tenants",
    href: "/landlord/tenants",
    icon: Users,
  },
  {
    title: "Rent Collection",
    href: "/landlord/rent-collection",
    icon: CreditCard,
  },
  {
    title: "Payment History",
    href: "/landlord/payment-history",
    icon: History,
  },
  {
    title: "Reports",
    href: "/landlord/reports",
    icon: FileText,
  },
  {
    title: "Settings",
    href: "/landlord/settings",
    icon: Settings,
  },
];
