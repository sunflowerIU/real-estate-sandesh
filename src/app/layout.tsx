import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { DM_Sans, Lora, Noto_Sans_Devanagari, Noto_Serif_Devanagari } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { EntryDoor } from "@/components/motion/entry-door";
import { LanguageProvider } from "@/components/providers/language-provider";
import { TenantSiteProvider } from "@/components/providers/tenant-site-provider";
import { SellPropertyDialogProvider } from "@/components/sell/sell-property-dialog";
import { getCurrentOrigin, getPublicWebsite } from "@/lib/properties";
import { getTenantTheme } from "@/lib/theme";
import "./globals.css";

const sans = DM_Sans({ variable: "--font-sans-custom", subsets: ["latin"], display: "swap" });
const serif = Lora({ variable: "--font-serif-custom", subsets: ["latin"], display: "swap", style: ["normal", "italic"] });
const nepaliSans = Noto_Sans_Devanagari({ variable: "--font-nepali-sans", subsets: ["devanagari"], display: "swap" });
const nepaliSerif = Noto_Serif_Devanagari({ variable: "--font-nepali-serif", subsets: ["devanagari"], display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const website = await getPublicWebsite();
  const name = website?.siteName || "Real Estate";
  const origin = await getCurrentOrigin();
  return {
    metadataBase: new URL(origin),
    title: { default: name, template: `%s | ${name}` },
    description: `Browse published property listings from ${name}.`,
    alternates: { canonical: "/" },
    openGraph: { type: "website", siteName: name, title: name, url: "/" },
    robots: website ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export async function generateViewport(): Promise<Viewport> {
  const website = await getPublicWebsite();
  return { themeColor: getTenantTheme(website?.primaryColor)?.primary ?? "#153b2f", colorScheme: "light" };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const website = await getPublicWebsite();
  if (!website) notFound();
  const theme = getTenantTheme(website.primaryColor);
  return (
    <html lang="ne-NP" suppressHydrationWarning className={`${sans.variable} ${serif.variable} ${nepaliSans.variable} ${nepaliSerif.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{if(sessionStorage.getItem("gharjagga-entry-door-seen-v4")==="true"||matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("entry-door-seen")}}catch(e){}` }} />
      </head>
      <body suppressHydrationWarning style={theme?.style}>
        <EntryDoor />
        <TenantSiteProvider website={website}>
          <LanguageProvider>
            <SellPropertyDialogProvider>
              <SkipLink />
              <SiteHeader />
              <main id="main-content">{children}</main>
              <SiteFooter />
            </SellPropertyDialogProvider>
          </LanguageProvider>
        </TenantSiteProvider>
      </body>
    </html>
  );
}
