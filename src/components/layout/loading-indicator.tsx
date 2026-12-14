"use client";

import { useSiteCopy } from "@/components/providers/language-provider";

export function LoadingIndicator({
  id,
  variant = "page",
}: {
  id?: string;
  variant?: "page" | "section";
}) {
  const { loading } = useSiteCopy();

  return (
    <div className={`loading-indicator loading-indicator-${variant}`} id={id} role="status" aria-live="polite">
      <span className="loading-spinner" aria-hidden="true" />
      <span>{loading}</span>
    </div>
  );
}
