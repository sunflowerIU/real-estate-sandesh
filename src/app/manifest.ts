import type { MetadataRoute } from "next";
import { getPublicWebsite } from "@/lib/properties";
import { getTenantTheme } from "@/lib/theme";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const website = await getPublicWebsite();
  const name = website?.siteName || "Real Estate";
  const theme = getTenantTheme(website?.primaryColor);
  return { name, short_name: name, description: `Published property listings from ${name}.`, start_url: "/", display: "standalone", background_color: theme?.background ?? "#f4f1e8", theme_color: theme?.primary ?? "#153b2f" };
}
