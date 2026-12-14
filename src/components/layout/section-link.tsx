"use client";

import type { ComponentProps, MouseEvent } from "react";
import Link from "next/link";

type SectionLinkProps = ComponentProps<typeof Link>;

export function SectionLink({ href, onClick, ...props }: SectionLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      (props.target && props.target !== "_self") ||
      typeof href !== "string"
    ) return;

    const destination = new URL(href, window.location.href);
    if (destination.origin !== window.location.origin || destination.pathname !== "/") return;
    const onHomePage = window.location.pathname === "/";
    const localContact = !onHomePage &&
      (destination.hash === "#contact" || destination.hash === "#contact-form") &&
      document.getElementById(destination.hash.slice(1));
    if (!onHomePage && !localContact) return;

    event.preventDefault();
    const nextUrl = onHomePage
      ? destination.pathname + destination.search + destination.hash
      : window.location.pathname + window.location.search + destination.hash;
    window.history.pushState(null, "", nextUrl);
    if (destination.hash) {
      window.requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(destination.hash.slice(1)))?.scrollIntoView({ block: "start" });
      });
    }
  }

  return <Link href={href} onClick={handleClick} {...props} prefetch={false} />;
}
