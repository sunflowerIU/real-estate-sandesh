"use client";

import { createContext, useContext } from "react";
import type { PublicWebsite } from "@/lib/properties";

const TenantSiteContext = createContext<PublicWebsite | null>(null);

export function TenantSiteProvider({ website, children }: { website: PublicWebsite; children: React.ReactNode }) {
  return <TenantSiteContext.Provider value={website}>{children}</TenantSiteContext.Provider>;
}

export function useTenantSite() {
  const website = useContext(TenantSiteContext);
  if (!website) throw new Error("Tenant website is unavailable.");
  return website;
}
