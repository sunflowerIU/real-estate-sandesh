"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { SellPropertyDialogTrigger } from "@/components/sell/sell-property-dialog";
import { useSiteCopy } from "@/components/providers/language-provider";
import { useTenantSite } from "@/components/providers/tenant-site-provider";
import { siteConfig } from "@/config/site";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const copy = useSiteCopy().hero;
  const website = useTenantSite();

  return (
    <section className="hero" aria-labelledby="hero-title">
      <Image className="hero-image" src="/house/hero-kathmandu.webp" alt={copy.imageAlt} fill priority sizes="100vw" />
      <div className="hero-overlay" />
      <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
      <div className="site-shell hero-content">
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="eyebrow eyebrow-light">{website.siteName || copy.eyebrow}</p>
          <h1 id="hero-title">{copy.titleLead} <em>{copy.titleEmphasis}</em></h1>
          <p className="hero-copy">{copy.copy}</p>
          <div className="hero-actions">
            <Link className="button button-accent" href="#properties">{copy.browse} <ArrowDown aria-hidden="true" /></Link>
            {siteConfig.salesEmail && <SellPropertyDialogTrigger className="button button-ghost-light">{copy.sell}</SellPropertyDialogTrigger>}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
