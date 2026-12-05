"use client";

import Link from "next/link";
import Image from "next/image";
import { useSiteCopy } from "@/components/providers/language-provider";
import { useTenantSite } from "@/components/providers/tenant-site-provider";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  const copy = useSiteCopy();
  const website = useTenantSite();
  const name = website.siteName || "Real Estate";
  return (
    <Link className="brand" data-inverse={inverse} href="/" aria-label={`${name} home`}>
      <span className={`brand-mark${website.logoUrl ? " brand-mark-with-logo" : ""}`} aria-hidden="true">
        {website.logoUrl ? <Image src={website.logoUrl} alt="" width={40} height={40} unoptimized className="brand-logo" /> : name.charAt(0).toUpperCase()}
      </span>
      <span>
        <strong>{name}</strong>
        <small>{copy.brandTagline}</small>
      </span>
    </Link>
  );
}
