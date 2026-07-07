"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Building2 } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { LANDLORD_NAV_ITEMS } from "@/modules/landlord/constants/navigation";
import { PROJECT_TITLE } from "@/modules/landlord/constants/dashboard";
import type { NavItem } from "@/modules/landlord/types/dashboard";
import { isNavItemActive } from "@/modules/landlord/utils/navigation";
import {
  clearSectionHash,
  getSectionHash,
  scrollToSection,
  setSectionHash,
} from "@/modules/landlord/utils/scroll-to-section";

function SidebarNavItem({
  item,
  hash,
  onHashChange,
}: {
  item: NavItem;
  hash: string;
  onHashChange: (hash: string) => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { setOpenMobile } = useSidebar();

  const handleScrollNavClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (!item.scrollToId) {
        return;
      }

      event.preventDefault();

      if (pathname === item.href) {
        setSectionHash(item.scrollToId);
        onHashChange(`#${item.scrollToId}`);
        scrollToSection(item.scrollToId);
      } else {
        router.push(`${item.href}#${item.scrollToId}`);
      }

      setOpenMobile(false);
    },
    [item.href, item.scrollToId, onHashChange, pathname, router, setOpenMobile],
  );

  const handleDashboardClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (item.href !== "/landlord" || !hash) {
        return;
      }

      event.preventDefault();
      clearSectionHash();
      onHashChange("");
      window.scrollTo({ top: 0, behavior: "smooth" });
      setOpenMobile(false);
    },
    [hash, item.href, onHashChange, setOpenMobile],
  );

  if (item.scrollToId) {
    return (
      <SidebarMenuItem>
        <SidebarMenuButton
          asChild
          isActive={isNavItemActive(pathname, item.href, {
            scrollToId: item.scrollToId,
            hash,
          })}
          tooltip={item.title}
        >
          <a href={`${item.href}#${item.scrollToId}`} onClick={handleScrollNavClick}>
            <item.icon />
            <span>{item.title}</span>
          </a>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  }

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        isActive={isNavItemActive(pathname, item.href, { hash })}
        tooltip={item.title}
      >
        <Link href={item.href} onClick={handleDashboardClick}>
          <item.icon />
          <span>{item.title}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

export function AppSidebar() {
  const [hash, setHash] = useState(() => {
    if (typeof window === "undefined") {
      return "";
    }

    return getSectionHash();
  });

  useEffect(() => {
    const handleHashChange = () => {
      setHash(getSectionHash());
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/landlord">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Building2 className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">{PROJECT_TITLE}</span>
                  <span className="truncate text-xs text-muted-foreground">
                    Landlord Portal
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {LANDLORD_NAV_ITEMS.map((item) => (
                <SidebarNavItem
                  key={item.title}
                  item={item}
                  hash={hash}
                  onHashChange={setHash}
                />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <p className="px-2 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
          Manage properties and tenants with ease.
        </p>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
