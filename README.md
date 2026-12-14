# Tenant public website

This Next.js site displays one agent's public website settings and published properties from the real-estate backend. It does not read `src/data/properties.json`.

## Local setup

1. Start the backend at `http://127.0.0.1:3030` and register an agent website with a subdomain label such as `test`.
2. Copy `.env.example` to `.env.local`. Set `TENANT_SUBDOMAIN=test` and `BACKEND_URL=http://127.0.0.1:3030`.
3. Run `pnpm dev -p 3002` and open `http://localhost:3002`. You can also use `http://test.localhost:3002` to select the `test` subdomain by hostname.

The site uses the subdomain for local testing, so no DNS verification is needed. Only published, non-archived properties appear. Property images come from ImageKit; listings without an image use a neutral placeholder. The homepage and property detail contact forms send inquiries through `/api/inquiries` to the backend. Property detail inquiries include the listing title, code, and URL in the message. Name and message are required, along with an email address or phone number. Inquiries appear in the agent's CRM inbox after the backend inquiry migration is applied. `NEXT_PUBLIC_SALES_EMAIL` is used only by the separate sell-property email flow.

## Inspecting site data

The homepage receives published listings from the server render. `/api/site-data` remains available for inspecting the mapped `website` and `properties` JSON, but the browser no longer requests it after rendering the same listings. Public website and listing reads are cached for up to 60 seconds. Same-page property filters and section links update browser history without fetching the page again. A full page reload or cross-page navigation may show a Next.js RSC stream; that stream is the rendered component payload, not the backend JSON. If the site data request fails in development, its JSON response includes an error detail and the server terminal logs the underlying error.

## Deployed addresses

Set `TENANT_BASE_DOMAIN` to the parent domain used for hosted subdomains. For example, `test.example.com` resolves the `test` subdomain when `TENANT_BASE_DOMAIN=example.com`. Other hostnames are looked up as custom domains and must be verified in the backend with a public DNS TXT record. DNS/HTTPS must also point the hostname to this Next.js deployment.

For custom domains, `www.example.com` uses the `example.com` website record in the backend. Register and verify only the apex domain; both hostnames must still point to this deployment in DNS/Vercel. Canonical metadata and sitemap URLs use the apex domain.
