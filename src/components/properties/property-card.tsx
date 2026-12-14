"use client";

import { memo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bath, BedDouble, BadgeCheck, CarFront, MapPin, Ruler } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useLanguage, useSiteCopy } from "@/components/providers/language-provider";
import { formatLocalizedNumber, formatPropertyPrice } from "@/lib/format";
import { getLocalizedProperty, localizeArea, localizePlace } from "@/lib/property-localization";
import { PROPERTY_PLACEHOLDER_SRC, canOptimizePropertyImage, imageKitPropertyLoader, isImageKitPropertyImage } from "@/lib/property-image";
import { propertyTypeLabel } from "@/types/property";
import type { Property } from "@/types/property";

interface PropertyCardProps {
  property: Property;
}

function PropertyCardComponent({ property }: PropertyCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const { language } = useLanguage();
  const copy = useSiteCopy().card;
  const localized = getLocalizedProperty(property, language);
  const imageSrc = imageFailed ? PROPERTY_PLACEHOLDER_SRC : property.image;
  return (
    <article className="property-card">
      <Link
        className="property-card-link"
        href={`/properties/${property.slug}`}
        aria-label={`${localized.title} ${copy.view}`}
        scroll={false}
        onNavigate={() => window.scrollTo(0, 0)}
      >
        <div className="property-media">
          <Image
            src={imageSrc}
            alt={localized.title}
            fill
            sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 380px"
            quality={50}
            loading="lazy"
            loader={isImageKitPropertyImage(imageSrc) ? imageKitPropertyLoader : undefined}
            unoptimized={!canOptimizePropertyImage(imageSrc)}
            onError={() => setImageFailed(true)}
          />
          <div className="property-badges">
            <Badge className="listing-badge">{propertyTypeLabel(property.type, language)}</Badge>
            {property.verified && <Badge className="verified-badge"><BadgeCheck /> {copy.verified}</Badge>}
          </div>
          <span className="card-arrow"><ArrowUpRight aria-hidden="true" /></span>
        </div>
        <div className="property-body">
          <div className="property-location"><MapPin aria-hidden="true" /> {localizePlace(property.location.locality, language)}, {localizePlace(property.location.district, language)}</div>
          <h3>{localized.title}</h3>
          <p>{localized.excerpt}</p>
          <div className="property-specs">
            {property.area.display && <span><Ruler aria-hidden="true" /> {localizeArea(property.area.display, language)}</span>}
            {property.bedrooms && <span><BedDouble aria-hidden="true" /> {formatLocalizedNumber(property.bedrooms, language)} {copy.bedrooms}</span>}
            {property.bathrooms && <span><Bath aria-hidden="true" /> {formatLocalizedNumber(property.bathrooms, language)} {copy.bathrooms}</span>}
            {property.parking && <span><CarFront aria-hidden="true" /> {formatLocalizedNumber(property.parking, language)} {copy.parking}</span>}
          </div>
          <div className="property-price-row">
            <div><strong>{property.priceNpr === null ? "Price on request" : formatPropertyPrice(property.priceNpr, language)}</strong>{property.negotiable && <small>{copy.negotiable}</small>}</div>
            {property.roadAccessFt > 0 && <span>{formatLocalizedNumber(Math.round(property.roadAccessFt), language)} {copy.road}</span>}
          </div>
        </div>
      </Link>
    </article>
  );
}

export const PropertyCard = memo(PropertyCardComponent);
