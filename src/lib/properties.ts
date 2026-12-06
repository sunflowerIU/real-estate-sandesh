import { headers } from "next/headers";
import type { Property, PropertyType } from "@/types/property";
import { PROPERTY_PLACEHOLDER_SRC } from "@/lib/property-image";

export type PublicWebsite = {
  domain: string | null;
  subdomain: string | null;
  siteName: string | null;
  logoUrl: string | null;
  primaryColor: string | null;
  facebookUrl: string | null;
  tiktokUrl: string | null;
  instagramUrl: string | null;
  youtubeUrl: string | null;
  xUrl: string | null;
  whatsappUrl: string | null;
  footerText: string | null;
  phoneNumbers: string[] | null;
};

type PublicImage = { url: string; position: number; isCover: boolean };
type PublicProperty = {
  id: string;
  code: string | null;
  title: string;
  propertyType: string;
  transactionType: string;
  province: string | null;
  district: string | null;
  municipality: string | null;
  locality: string | null;
  priceNpr: string | null;
  landAreaValue: string | null;
  landAreaUnit: string | null;
  landAreaSqMm: string | null;
  bedrooms: number | null;
  bathrooms: number | null;
  roadAccessMeters: string | null;
  facing: string | null;
  description: string | null;
  createdAt: string;
  images: PublicImage[];
};

const apiBase = (process.env.BACKEND_URL || "http://127.0.0.1:3030").replace(
  /\/$/,
  "",
);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const units: Record<string, string> = {
  ROPANI: "ropani",
  AANA: "aana",
  PAISA: "paisa",
  DAAM: "daam",
  BIGHA: "bigha",
  KATTHA: "kattha",
  DHUR: "dhur",
  SQ_FT: "sq ft",
  SQ_M: "sq m",
};

async function tenantQuery() {
  const requestHost = ((await headers()).get("host") ?? "")
    .split(":")[0]
    .toLowerCase();
  const host = requestHost.startsWith("www.")
    ? requestHost.slice(4)
    : requestHost;
  if (host.endsWith(".localhost")) {
    return new URLSearchParams({
      subdomain: host.slice(0, -".localhost".length),
    });
  }
  if (host === "localhost" || host === "127.0.0.1") {
    const subdomain = process.env.TENANT_SUBDOMAIN?.trim().toLowerCase();
    if (!subdomain)
      throw new Error("Set TENANT_SUBDOMAIN in .env.local for local testing.");
    return new URLSearchParams({ subdomain });
  }
  const baseDomain = process.env.TENANT_BASE_DOMAIN?.trim().toLowerCase();
  if (baseDomain && host.endsWith(`.${baseDomain}`)) {
    const subdomain = host.slice(0, -(baseDomain.length + 1));
    if (
      /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(subdomain) &&
      !["www", "api", "admin"].includes(subdomain)
    ) {
      return new URLSearchParams({ subdomain });
    }
  }
  return new URLSearchParams({ domain: host });
}

async function api<T>(path: string, query: URLSearchParams, revalidate?: number): Promise<T | null> {
  const response = await fetch(
    `${apiBase}/api/v1/public/tenant-website${path}?${query}`,
    {
      ...(revalidate === undefined ? { cache: "no-store" as const } : { next: { revalidate } }),
      signal: AbortSignal.timeout(10_000),
    },
  );
  if (response.status === 404) return null;
  if (!response.ok)
    throw new Error(`Public website API failed (${response.status}).`);
  return response.json() as Promise<T>;
}

export async function getPublicWebsite() {
  return api<PublicWebsite>("", await tenantQuery(), 300);
}

export async function getCurrentOrigin() {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const canonicalHost = host.startsWith("www.") ? host.slice(4) : host;
  const protocol =
    host.startsWith("localhost") || host.startsWith("127.0.0.1")
      ? "http"
      : "https";
  return `${protocol}://${canonicalHost}`;
}

function mapProperty(item: PublicProperty): Property {
  const type = item.propertyType.toLowerCase() as PropertyType;
  const value = item.landAreaValue;
  const unit = item.landAreaUnit;
  const images = item.images
    .filter((entry) => entry.url?.trim())
    .sort((a, b) => a.position - b.position);
  const image =
    images.find((entry) => entry.isCover)?.url ??
    images[0]?.url ??
    PROPERTY_PLACEHOLDER_SRC;
  const numericPrice = item.priceNpr === null ? null : Number(item.priceNpr);
  return {
    id: item.id,
    code: item.code,
    slug: item.id,
    type,
    title: item.title,
    excerpt:
      item.description?.slice(0, 160) ||
      "View property details and contact us for more information.",
    description:
      item.description ||
      "Contact us for more information about this property.",
    priceNpr:
      numericPrice !== null && Number.isSafeInteger(numericPrice)
        ? numericPrice
        : null,
    priceLabel: "",
    negotiable: false,
    location: {
      locality: item.locality ?? item.municipality ?? item.district ?? "Nepal",
      municipality: item.municipality ?? "",
      district: item.district ?? "",
      province: item.province ?? "",
    },
    area: {
      system: ["BIGHA", "KATTHA", "DHUR"].includes(unit ?? "")
        ? "terai"
        : "hill",
      display:
        value && unit ? `${value} ${units[unit] ?? unit.toLowerCase()}` : "",
      sqFt: item.landAreaSqMm ? Number(item.landAreaSqMm) / 92903.04 : 0,
    },
    image,
    media: images.map((entry) => ({
      type: "image",
      src: entry.url,
      alt: item.title,
    })),
    featured: false,
    verified: false,
    postedAt: item.createdAt,
    roadAccessFt: item.roadAccessMeters
      ? Number(item.roadAccessMeters) * 3.28084
      : 0,
    facing: item.facing
      ?.toLowerCase()
      .replaceAll("_", "-") as Property["facing"],
    bedrooms: item.bedrooms ?? undefined,
    bathrooms: item.bathrooms ?? undefined,
    amenities: [],
  };
}

export async function getProperties(): Promise<Property[]> {
  const query = await tenantQuery();
  query.set("pageSize", "100");
  const first = await api<{
    items: PublicProperty[];
    pagination: { totalPages: number };
  }>("/properties", query);
  if (!first) return [];
  const pages = await Promise.all(
    Array.from(
      { length: Math.max(0, first.pagination.totalPages - 1) },
      (_, index) => {
        const pageQuery = new URLSearchParams(query);
        pageQuery.set("page", String(index + 2));
        return api<{ items: PublicProperty[] }>("/properties", pageQuery);
      },
    ),
  );
  return [...first.items, ...pages.flatMap((page) => page?.items ?? [])].map(
    mapProperty,
  );
}

export async function getPropertyBySlug(
  slug: string,
): Promise<Property | undefined> {
  if (!uuid.test(slug)) return undefined;
  const item = await api<PublicProperty>(
    `/properties/${slug}`,
    await tenantQuery(),
  );
  return item ? mapProperty(item) : undefined;
}

export function getLocalities(properties: Property[]): string[] {
  return [
    ...new Set(
      properties.map((property) => property.location.locality).filter(Boolean),
    ),
  ].sort();
}
