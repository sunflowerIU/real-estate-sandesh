import type { MetadataRoute } from "next";
import { getCurrentOrigin, getProperties, getPublicWebsite } from "@/lib/properties";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const website = await getPublicWebsite();
  if (!website) return [];
  const origin = await getCurrentOrigin();
  const listings = (await getProperties()).map((property) => ({
    url: `${origin}/properties/${property.slug}`,
    lastModified: new Date(property.postedAt),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));
  return [{ url: origin, lastModified: new Date(), changeFrequency: "daily", priority: 1 }, ...listings];
}
