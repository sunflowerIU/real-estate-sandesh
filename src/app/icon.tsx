import { ImageResponse } from "next/og";
import { getPublicWebsite } from "@/lib/properties";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const website = await getPublicWebsite();
  const name = website?.siteName || "Real Estate";
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 18, background: website?.primaryColor || "#174536", color: "#fff", fontSize: 34, fontWeight: 800 }}>{name.charAt(0).toUpperCase()}</div>,
    size,
  );
}
