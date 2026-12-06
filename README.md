# Tenant public website

This Next.js site displays one agent's public website settings and published properties from the real-estate backend. It does not read `src/data/properties.json`.

## Local setup

1. Start the backend at `http://127.0.0.1:3030` and register an agent website with a subdomain label such as `test`.
2. Copy `.env.example` to `.env.local`. Set `TENANT_SUBDOMAIN=test` and `BACKEND_URL=http://127.0.0.1:3030`.
3. Run `pnpm dev -p 3002` and open `http://localhost:3002`. You can also use `http://test.localhost:3002` to select the `test` subdomain by hostname.

The site uses the subdomain for local testing, so no DNS verification is needed. Only published, non-archived properties appear. Property images come from ImageKit; listings without an image use a neutral placeholder. The homepage contact form sends inquiries through `/api/inquiries` to the backend. Name and message are required, along with an email address or phone number. Inquiries appear in the agent's CRM inbox after the backend inquiry migration is applied. `NEXT_PUBLIC_SALES_EMAIL` is used only by the separate sell-property email flow.

## Inspecting site data

On the homepage, open DevTools → Network → Fetch/XHR and select `/api/site-data`. Its Preview or Response tab contains readable JSON with `website` settings and the mapped `properties` displayed by the site. The browser requests it after the initial server-rendered page loads and refreshes the listings from that response. A full page reload with DevTools open shows the request again. Next.js page navigation may also show an RSC stream; that stream is the rendered component payload, not the backend JSON. If the site data request fails in development, its JSON response includes an error detail and the server terminal logs the underlying error.

## Deployed addresses

Set `TENANT_BASE_DOMAIN` to the parent domain used for hosted subdomains. For example, `test.example.com` resolves the `test` subdomain when `TENANT_BASE_DOMAIN=example.com`. Other hostnames are looked up as custom domains and must be verified in the backend with a public DNS TXT record. DNS/HTTPS must also point the hostname to this Next.js deployment.

For custom domains, `www.example.com` uses the `example.com` website record in the backend. Register and verify only the apex domain; both hostnames must still point to this deployment in DNS/Vercel. Canonical metadata and sitemap URLs use the apex domain.
