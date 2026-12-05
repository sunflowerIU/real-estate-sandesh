import type { MetadataRoute } from "next";
import { getPublicWebsite } from "@/lib/properties";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const website = await getPublicWebsite();
  const name = website?.siteName || "Real Estate";
  return { name, short_name: name, description: `Published property listings from ${name}.`, start_url: "/", display: "standalone", background_color: "#f4f1e8", theme_color: website?.primaryColor || "#153b2f" };
}
