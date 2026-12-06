import { ImageResponse } from "next/og";
import { getPublicWebsite } from "@/lib/properties";
import { getTenantTheme } from "@/lib/theme";

export const alt = "Published property listings";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const website = await getPublicWebsite();
  const name = website?.siteName || "Real Estate";
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 28, padding: 76, color: "#f8f3e7", background: getTenantTheme(website?.primaryColor)?.primary ?? "#153b2f", fontFamily: "sans-serif" }}>
      <div style={{ fontSize: 36, fontWeight: 700 }}>{name}</div>
      <div style={{ fontSize: 76, lineHeight: 1.06, maxWidth: 1000 }}>Find your next property.</div>
      <div style={{ fontSize: 26 }}>Browse published listings and explore the details.</div>
    </div>, size,
  );
}
