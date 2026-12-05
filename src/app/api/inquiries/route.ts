import { getPublicWebsite } from "@/lib/properties";

const apiBase = (process.env.BACKEND_URL || "http://127.0.0.1:3030").replace(/\/$/, "");

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    let originHost: string | undefined;
    try {
      originHost = new URL(origin).host.toLowerCase();
    } catch {
      // An invalid Origin is never a same-origin request.
    }
    const requestHost = (request.headers.get("host") ?? new URL(request.url).host).toLowerCase();
    const fetchSite = request.headers.get("sec-fetch-site");
    if (originHost !== requestHost || (fetchSite && fetchSite !== "same-origin"))
      return Response.json({ error: "Request origin is not allowed." }, { status: 403 });
  }
  const website = await getPublicWebsite();
  if (!website) return Response.json({ error: "Website not found." }, { status: 404 });
  const raw = await request.text();
  if (raw.length > 10_000) return Response.json({ error: "Message is too large." }, { status: 413 });
  let input: unknown;
  try { input = JSON.parse(raw); } catch { return Response.json({ error: "Invalid request." }, { status: 400 }); }
  if (!input || typeof input !== "object" || Array.isArray(input))
    return Response.json({ error: "Invalid request." }, { status: 400 });
  const lookup = website.subdomain ? { subdomain: website.subdomain } : { domain: website.domain };
  try {
    const response = await fetch(`${apiBase}/api/v1/public/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...input, ...lookup }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    return new Response(await response.text(), {
      status: response.status,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  } catch {
    return Response.json({ error: "The service is unavailable. Please try again." }, { status: 502 });
  }
}
