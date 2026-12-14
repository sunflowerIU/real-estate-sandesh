import { Suspense } from "react";
import { notFound } from "next/navigation";
import { LoadingIndicator } from "@/components/layout/loading-indicator";
import { PropertyExplorer } from "@/components/properties/property-explorer";
import { Hero } from "@/components/sections/hero";
import { UnitGuide } from "@/components/sections/unit-guide";
import { ContactSection } from "@/components/sections/contact-section";
import { getProperties, getPublicWebsite } from "@/lib/properties";

async function PropertyListings() {
  const properties = await getProperties();
  if (!properties) notFound();
  return <PropertyExplorer properties={properties} />;
}

export default async function HomePage() {
  const website = await getPublicWebsite();
  if (!website) notFound();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: website.siteName || "Real Estate",
    areaServed: { "@type": "Country", name: "Nepal" },
    description: "Published property listings.",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Hero />
      <Suspense fallback={<LoadingIndicator id="properties" variant="section" />}>
        <PropertyListings />
      </Suspense>
      <UnitGuide />
      <ContactSection />
    </>
  );
}
