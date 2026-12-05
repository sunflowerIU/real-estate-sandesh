import type { MetadataRoute } from "next";
import { getCurrentOrigin, getPublicWebsite } from "@/lib/properties";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const website = await getPublicWebsite();
  if (!website) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${await getCurrentOrigin()}/sitemap.xml` };
}
