"use client";

import Link from "next/link";
import { Brand } from "@/components/layout/brand";
import { useLanguage } from "@/components/providers/language-provider";
import { useTenantSite } from "@/components/providers/tenant-site-provider";
import { siteConfig } from "@/config/site";
import { navigationCopy } from "@/i18n/navigation";

export function SiteFooter() {
  const { language } = useLanguage();
  const website = useTenantSite();
  const copy = navigationCopy[language];
  return (
    <footer className="site-footer">
      <div className="site-shell footer-grid">
        <div className="footer-intro"><Brand inverse /><p>{copy.footer.intro}</p></div>
        <div className="footer-column">
          <h3>{copy.footer.explore}</h3>
          {siteConfig.nav.filter((item) => item.key !== "sell").map((item) => <Link key={item.key} href={item.href}>{copy[item.key]}</Link>)}
        </div>
        {siteConfig.salesEmail && <div className="footer-column"><h3>{copy.footer.contact}</h3><a href={`mailto:${siteConfig.salesEmail}`}>{siteConfig.salesEmail}</a></div>}
      </div>
      <div className="site-shell footer-bottom"><span>© {new Date().getFullYear()} {website.siteName || "Real Estate"}.</span></div>
    </footer>
  );
}
