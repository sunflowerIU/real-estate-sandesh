import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { PropertyDetail } from "@/components/properties/property-detail";
import { ContactSection } from "@/components/sections/contact-section";
import { getPropertyBySlug } from "@/lib/properties";

export async function generateMetadata({
  params,
}: PageProps<"/properties/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) return {};
  return {
    title: property.title,
    description: property.excerpt,
    alternates: { canonical: `/properties/${property.slug}` },
    openGraph: {
      title: property.title,
      description: property.excerpt,
      type: "article",
      images: [{ url: property.image, alt: property.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: property.title,
      description: property.excerpt,
      images: [property.image],
    },
  };
}

export default async function PropertyPage({
  params,
}: PageProps<"/properties/[slug]">) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) notFound();
  if (slug !== property.slug) permanentRedirect(`/properties/${property.slug}`);
  const listingData = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    description: property.description,
    url: `/properties/${property.slug}`,
    image: property.image,
    datePosted: property.postedAt,
    offers: {
      "@type": "Offer",
      ...(property.priceNpr !== null ? { price: property.priceNpr } : {}),
      priceCurrency: "NPR",
    },
  };

  return (
    <>
      <article className="detail-page">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(listingData) }}
        />
        <PropertyDetail property={property} />
      </article>
      <ContactSection property={{ title: property.title, code: property.code ?? null, slug: property.slug }} />
    </>
  );
}
