"use client";

import { useCallback, useEffect, useState } from "react";

import { PropertiesSection } from "@/modules/landlord/components/dashboard/properties-section";
import { StatsGrid } from "@/modules/landlord/components/dashboard/stats-grid";
import {
  LOADING_DELAY_MS,
  PROPERTIES_SECTION_ID,
} from "@/modules/landlord/constants/dashboard";
import {
  computeDashboardStats,
  DUMMY_PROPERTIES,
} from "@/modules/landlord/data/dummy-properties";
import {
  getSectionHash,
  scrollToSection,
} from "@/modules/landlord/utils/scroll-to-section";

export function LandlordDashboard() {
  const [isLoading, setIsLoading] = useState(true);

  const scrollToPropertiesIfNeeded = useCallback(() => {
    const hash = getSectionHash();

    if (hash === `#${PROPERTIES_SECTION_ID}`) {
      scrollToSection(PROPERTIES_SECTION_ID);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, LOADING_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoading) {
      return;
    }

    scrollToPropertiesIfNeeded();

    const handleHashChange = () => {
      scrollToPropertiesIfNeeded();
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [isLoading, scrollToPropertiesIfNeeded]);

  const stats = computeDashboardStats(DUMMY_PROPERTIES);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-sm text-muted-foreground">
          Welcome back. Here is an overview of your rental portfolio.
        </p>
      </div>

      <StatsGrid stats={stats} isLoading={isLoading} />
      <PropertiesSection properties={DUMMY_PROPERTIES} isLoading={isLoading} />
    </div>
  );
}
