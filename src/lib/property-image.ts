export const PROPERTY_PLACEHOLDER_SRC = "/api/property-placeholder.svg";

export function isImageKitPropertyImage(src: string) {
  try {
    const url = new URL(src);
    return (
      url.protocol === "https:" &&
      url.hostname === "ik.imagekit.io" &&
      url.pathname.startsWith("/kpsrealestate/") &&
      !url.searchParams.has("ik-s")
    );
  } catch {
    return false;
  }
}

export function canOptimizePropertyImage(src: string) {
  return (src.startsWith("/") && !src.startsWith("//")) || isImageKitPropertyImage(src);
}

export function imageKitPropertyLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  const url = new URL(src);
  const existing = url.searchParams.get("tr");
  url.searchParams.set("tr", [existing, `w-${width}`, `q-${quality ?? 75}`].filter(Boolean).join(","));
  return url.toString();
}
