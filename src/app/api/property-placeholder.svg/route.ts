import { getPublicWebsite } from "@/lib/properties";
import { getTenantTheme } from "@/lib/theme";

export async function GET() {
  const website = await getPublicWebsite();
  const colors = getTenantTheme(website?.primaryColor)?.placeholder ?? {
    background: "#e6ece6",
    house: "#a6b9a8",
    outline: "#456a55",
  };

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640" role="img" aria-label="Property photo unavailable"><rect width="960" height="640" fill="${colors.background}"/><path d="M250 390 480 220l230 170v170H250z" fill="${colors.house}"/><path d="M220 390 480 200l260 190" fill="none" stroke="${colors.outline}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/><rect x="440" y="435" width="80" height="125" fill="${colors.outline}"/></svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=300",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
