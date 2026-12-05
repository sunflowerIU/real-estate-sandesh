"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Bath, BedDouble, Check, Compass, MapPin, Ruler, ShieldCheck, Waypoints } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PropertyMediaCarousel } from "@/components/properties/property-media-carousel";
import { useLanguage, useSiteCopy } from "@/components/providers/language-provider";
import { SellPropertyDialogTrigger } from "@/components/sell/sell-property-dialog";
import { siteConfig } from "@/config/site";
import { formatLocalizedNumber, formatPropertyPrice } from "@/lib/format";
import { getLocalizedProperty, localizeArea, localizePlace, localizeTerm } from "@/lib/property-localization";
import { propertyTypeLabel } from "@/types/property";
import type { Property } from "@/types/property";

export function PropertyDetail({ property }: { property: Property }) {
  const { language } = useLanguage();
  const copy = useSiteCopy().detail;
  const localized = getLocalizedProperty(property, language);
  const media = property.media?.length
    ? property.media
    : [{ type: "image" as const, src: property.image, alt: localized.title }];

  return (
    <div className="site-shell detail-shell">
      <div className="detail-first-screen">
      <Link className="detail-back" href="/#properties"><ArrowLeft /> {copy.back}</Link>
      <div className="detail-heading">
        <div>
          <div className="detail-badges">
            <Badge>{propertyTypeLabel(property.type, language)}</Badge>
            {property.verified && <Badge variant="secondary"><ShieldCheck /> {copy.verified}</Badge>}
            {property.code && <span className="detail-code">{copy.code} <strong>{property.code}</strong></span>}
          </div>
          <h1>{localized.title}</h1>
          <p className="detail-heading-location"><MapPin /> {localizePlace(property.location.locality, language)}, {localizePlace(property.location.district, language)}</p>
        </div>
        <div className="detail-heading-price">
          <span>{copy.askingPrice}</span>
          <strong>{property.priceNpr === null ? copy.priceOnRequest : formatPropertyPrice(property.priceNpr, language)}</strong>
          {property.negotiable && <small>{copy.negotiable}</small>}
        </div>
      </div>
      <div className="detail-hero">
        <PropertyMediaCarousel title={localized.title} media={media} copy={{ gallery: copy.gallery, swipe: copy.swipe, previous: copy.previous, next: copy.next, choose: copy.choose, show: copy.show }} />
        <aside className="detail-summary">
          <p className="eyebrow">{copy.atAGlance}</p>
          <h2>{copy.propertyDetails}</h2>
          <dl className="detail-facts">
            {property.area.display && <div><dt><Ruler /> {copy.area}</dt><dd>{localizeArea(property.area.display, language)}</dd></div>}
            {property.roadAccessFt > 0 && <div><dt><Waypoints /> {copy.road}</dt><dd>{formatLocalizedNumber(Math.round(property.roadAccessFt), language)} {language === "ne" ? "फिट" : "ft"}</dd></div>}
            {property.facing && <div><dt><Compass /> {copy.facing}</dt><dd>{localizeTerm(property.facing, language)}</dd></div>}
            {property.bedrooms && <div><dt><BedDouble /> {copy.bedrooms}</dt><dd>{formatLocalizedNumber(property.bedrooms, language)}</dd></div>}
            {property.bathrooms && <div><dt><Bath /> {copy.bathrooms}</dt><dd>{formatLocalizedNumber(property.bathrooms, language)}</dd></div>}
          </dl>
          {siteConfig.salesEmail
            ? <SellPropertyDialogTrigger className="button button-primary detail-cta">{copy.enquire} <ArrowUpRight /></SellPropertyDialogTrigger>
            : <Link className="button button-primary detail-cta" href="/#contact">{copy.enquire} <ArrowUpRight /></Link>}
        </aside>
      </div>
      </div>
      <div className="detail-content">
        <section><p className="eyebrow">{copy.overview}</p><h2>{copy.closer}</h2><p>{localized.description}</p></section>
        {localized.amenities.length > 0 && <section><p className="eyebrow">{copy.included}</p><h2>{copy.highlights}</h2><ul>{localized.amenities.map((item) => <li key={item}><Check /> {item}</li>)}</ul></section>}
      </div>
    </div>
  );
}
