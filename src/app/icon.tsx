import { ImageResponse } from "next/og";
import { getPublicWebsite } from "@/lib/properties";
import { getTenantTheme } from "@/lib/theme";

/* eslint-disable @next/next/no-img-element -- ImageResponse rasterizes the logo into a 64px favicon. */

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const website = await getPublicWebsite();
  const name = website?.siteName || "Real Estate";
  const logoUrl = website?.logoUrl;
  let logoSrc: string | null = null;

  if (logoUrl) {
    try {
      const url = new URL(logoUrl);
      if (url.protocol === "https:" && url.hostname === "ik.imagekit.io" && url.pathname.startsWith("/kpsrealestate/")) {
        const response = await fetch(url, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(10_000) });
        const mime = response.headers.get("content-type")?.split(";")[0];
        if (response.ok && mime && ["image/png", "image/jpeg", "image/webp"].includes(mime)) {
          logoSrc = `data:${mime};base64,${Buffer.from(await response.arrayBuffer()).toString("base64")}`;
        }
      }
    } catch {
      // Keep the letter icon when the logo cannot be loaded.
    }
  }

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 18, background: logoSrc ? "transparent" : getTenantTheme(website?.primaryColor)?.primary ?? "#174536", color: "#fff", fontSize: 34, fontWeight: 800 }}>
      {logoSrc ? <img src={logoSrc} alt="" width="64" height="64" style={{ objectFit: "contain" }} /> : name.charAt(0).toUpperCase()}
    </div>,
    { ...size, headers: { "Cache-Control": "public, max-age=300" } },
  );
}
