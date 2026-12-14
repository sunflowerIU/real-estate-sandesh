"use client";

import { Mail, Phone } from "lucide-react";
import { Brand } from "@/components/layout/brand";
import { SectionLink } from "@/components/layout/section-link";
import { useLanguage } from "@/components/providers/language-provider";
import { useTenantSite } from "@/components/providers/tenant-site-provider";
import { siteConfig } from "@/config/site";
import { navigationCopy } from "@/i18n/navigation";

const socialPlatforms = [
  { key: "facebookUrl", label: "Facebook" },
  { key: "tiktokUrl", label: "TikTok" },
  { key: "instagramUrl", label: "Instagram" },
  { key: "youtubeUrl", label: "YouTube" },
  { key: "xUrl", label: "X" },
  { key: "whatsappUrl", label: "WhatsApp" },
] as const;

function socialHref(value: string | null) {
  if (!value?.trim()) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

function SocialIcon({ platform }: { platform: (typeof socialPlatforms)[number] }) {
  if (platform.key === "facebookUrl") {
    return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14.5 20v-7h2.4l.4-3h-2.8V8.1c0-.9.3-1.4 1.5-1.4h1.5V4.1c-.3-.1-1.2-.1-2.2-.1-2.3 0-3.8 1.4-3.8 4v2H9v3h2.5v7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  }
  if (platform.key === "tiktokUrl") {
    return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14.5 4c.1 2.4 1.5 4 4 4.2v2.8a7.6 7.6 0 0 1-4-1.1v5.2a4.7 4.7 0 1 1-4.7-4.7v2.8a1.9 1.9 0 1 0 1.9 1.9V4h2.8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>;
  }
  if (platform.key === "instagramUrl") {
    return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="3.8" stroke="currentColor" strokeWidth="1.8" /><circle cx="17.3" cy="6.8" r="1" fill="currentColor" /></svg>;
  }
  if (platform.key === "youtubeUrl") {
    return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4" stroke="currentColor" strokeWidth="1.8" /><path d="m10 9 5 3-5 3V9Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>;
  }
  if (platform.key === "xUrl") {
    return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 4h3.4L20 20h-3.4L4 4Z" stroke="currentColor" strokeWidth="1.7" /><path d="m20 4-6.2 7.1M10.2 12.9 4 20" stroke="currentColor" strokeWidth="1.7" /></svg>;
  }
  if (platform.key === "whatsappUrl") {
    return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.3 11.7a8.3 8.3 0 0 1-12.1 7.4L4 20l1-4a8.3 8.3 0 1 1 15.3-4.3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="M8.5 8.4c.3-.3.7-.3 1 0l1 1.5c.2.3.2.6 0 .9l-.6.7c.7 1.3 1.7 2.3 3 3l.7-.6c.3-.2.6-.2.9 0l1.5 1c.3.3.3.7 0 1-.6.7-1.4 1-2.2.8-3.2-.8-5.7-3.3-6.5-6.5-.2-.8.1-1.6.8-2.2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /></svg>;
  }
  return null;
}

export function SiteFooter() {
  const { language } = useLanguage();
  const website = useTenantSite();
  const copy = navigationCopy[language];
  const socialLinks = socialPlatforms.flatMap((platform) => {
    const href = socialHref(website[platform.key]);
    return href ? [{ ...platform, href }] : [];
  });
  const phoneNumbers = (website.phoneNumbers ?? []).flatMap((number) => {
    const display = number.trim();
    const dialable = display.replace(/[^\d+]/g, "");
    return /^\+?\d+$/.test(dialable) ? [{ display, dialable }] : [];
  });
  return (
    <footer className="site-footer">
      <div className="site-shell footer-grid">
        <div className="footer-intro">
          <Brand inverse />
          <p>{website.footerText?.trim() || copy.footer.intro}</p>
          {socialLinks.length > 0 && (
            <div className="footer-social">
              <h3>{copy.footer.follow}</h3>
              <div className="footer-social-links">
                {socialLinks.map((platform) => (
                  <a key={platform.key} href={platform.href} target="_blank" rel="noopener noreferrer" aria-label={platform.label} title={platform.label}>
                    <SocialIcon platform={platform} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="footer-column">
          <h3>{copy.footer.explore}</h3>
          {siteConfig.nav.filter((item) => item.key !== "sell").map((item) => <SectionLink key={item.key} href={item.href}>{copy[item.key]}</SectionLink>)}
        </div>
        {(phoneNumbers.length > 0 || siteConfig.salesEmail) && (
          <div className="footer-column">
            <h3>{copy.footer.contact}</h3>
            {phoneNumbers.map(({ display, dialable }, index) => (
              <a className="footer-contact-link" key={`${dialable}-${index}`} href={`tel:${dialable}`}>
                <Phone aria-hidden="true" />{display}
              </a>
            ))}
            {siteConfig.salesEmail && (
              <a className="footer-contact-link" href={`mailto:${siteConfig.salesEmail}`}>
                <Mail aria-hidden="true" />{siteConfig.salesEmail}
              </a>
            )}
          </div>
        )}
      </div>
      <div className="site-shell footer-bottom"><span>© {new Date().getFullYear()} {website.siteName || "Real Estate"}.</span></div>
    </footer>
  );
}
