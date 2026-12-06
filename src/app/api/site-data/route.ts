import { getProperties, getPublicWebsite } from "@/lib/properties";

export async function GET() {
  try {
    const [website, properties] = await Promise.all([
      getPublicWebsite(),
      getProperties(),
    ]);
    if (!website) {
      return Response.json({ error: "Website not found." }, { status: 404 });
    }
    return Response.json(
      { website, properties },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Unable to load public site data", error);
    return Response.json(
      {
        error: "Site data is unavailable.",
        ...(process.env.NODE_ENV === "development" && error instanceof Error
          ? { detail: error.message }
          : {}),
      },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
