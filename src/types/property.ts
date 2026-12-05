export type PropertyType = "house" | "land" | "apartment" | "commercial" | "other";
export function propertyTypeLabel(type: PropertyType, language: "en" | "ne" = "en") {
  const labels = language === "ne"
    ? { house: "घर", apartment: "अपार्टमेन्ट", land: "जग्गा", commercial: "व्यावसायिक", other: "अन्य सम्पत्ति" }
    : { house: "House", apartment: "Apartment", land: "Land", commercial: "Commercial", other: "Other property" };
  return labels[type];
}

export type AreaSystem = "hill" | "terai";

export interface PropertyArea {
  system: AreaSystem;
  display: string;
  sqFt: number;
  ropani?: number;
  aana?: number;
  paisa?: number;
  daam?: number;
  bigha?: number;
  kattha?: number;
  dhur?: number;
}

export interface PropertyLocation {
  locality: string;
  municipality: string;
  district: string;
  province: string;
}

export interface PropertyMedia {
  type: "image" | "video";
  src: string;
  alt?: string;
  poster?: string;
}

export interface PropertyTranslation {
  title: string;
  excerpt: string;
  description: string;
  amenities: string[];
}

export interface Property {
  id: string;
  code?: string | null;
  slug: string;
  type: PropertyType;
  title: string;
  excerpt: string;
  description: string;
  priceNpr: number | null;
  priceLabel: string;
  negotiable: boolean;
  location: PropertyLocation;
  area: PropertyArea;
  image: string;
  media?: PropertyMedia[];
  featured: boolean;
  verified: boolean;
  postedAt: string;
  roadAccessFt: number;
  roadType?: "blacktopped" | "gravel" | "concrete";
  facing?: "east" | "west" | "north" | "south" | "north-east" | "south-east" | "north-west" | "south-west";
  bedrooms?: number;
  bathrooms?: number;
  floors?: number;
  parking?: number;
  furnishing?: "furnished" | "semi-furnished" | "unfurnished";
  amenities: string[];
  translations?: Partial<Record<"ne" | "en", PropertyTranslation>>;
}

export interface PropertyFilters {
  query: string;
  type: "all" | PropertyType;
  locality: "all" | string;
  maxPrice: number;
  areaSystem: "all" | AreaSystem;
}
