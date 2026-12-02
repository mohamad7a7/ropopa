# ROPOPA — Nuxt 4 Frontend

A redesigned, responsive, bilingual (English / Persian) Nuxt frontend for Roshan Poulad Pars (ROPOPA). The project is built with Nuxt 4, Vue and plain CSS. Server-side rendering is enabled.

## Included pages

- `/` — Homepage
- `/about` — Company profile, disciplines, partners and selected client names
- `/services` — Industrial, construction and design capabilities
- `/services/:slug` — Service detail pages
- `/products` — Product catalogue with search and category filters
- `/products/:slug` — Product detail / inquiry pages
- `/projects` — Project focus areas and student-project section
- `/events` — Events archive (includes the ADIPEC 2024 item found on the current website)
- `/contact` — Contact details and inquiry form

## Run locally

Use Node.js 20 or newer.

```bash
npm install
cp .env.example .env
npm run dev
```

The dev server listens on port `3000` and allows `frappe.localhost` and `ropopa.localhost` by default. Open the Nuxt site with the same hostname as your Frappe site (for example, `http://frappe.localhost:3000`) so browser session cookies can be shared across the two ports. Add other development hostnames to `NUXT_ALLOWED_HOSTS` in `.env` as needed.

## Design and content notes

- The English version is the default to match the current root URL of ropopa.com. Use the `EN / فا` control in the header to switch to Persian; the selected language is stored in a cookie and the document direction changes between LTR and RTL.
- Company profile, service areas, product families, sample product models, event reference, address and contact details are based on the current public website.
- Product and project images are remote CDN image URLs used as visual placeholders. Replace them with approved ROPOPA media URLs when those are ready. No archive, source-site export or image folder from the old website is included.
- Product cards are enquiry-oriented; this is not an online checkout/e-commerce implementation.
- Lists in `app/data/site.js` are bundled preview content. This keeps the design populated before the Frappe content API is connected.

## Frappe connection

The frontend includes a same-origin Nitro proxy. The browser calls Nuxt at `/api/frappe/:method`; Nuxt forwards the request to Frappe and passes the session cookie and Frappe CSRF header when present.

1. Copy `.env.example` to `.env`.
2. Set `NUXT_FRAPPE_BASE_URL` to the Frappe site URL, for example `http://frappe.localhost:8000`.
3. Create whitelisted Frappe API methods for the resources you want to serve.
4. Add the exact dotted method paths to `NUXT_FRAPPE_ALLOWED_METHODS` (comma-separated).
5. Set the corresponding frontend resource method variables.

Example only — these are **method names you must create in your Frappe app**; they are not assumed to exist:

```env
NUXT_FRAPPE_BASE_URL=http://frappe.localhost:8000
NUXT_FRAPPE_ALLOWED_METHODS=ropopa.api.catalog.get_services,ropopa.api.catalog.get_products,ropopa.api.projects.get_projects,ropopa.api.events.get_events,ropopa.api.inquiries.create

NUXT_PUBLIC_FRAPPE_METHODS_SERVICES=ropopa.api.catalog.get_services
NUXT_PUBLIC_FRAPPE_METHODS_PRODUCTS=ropopa.api.catalog.get_products
NUXT_PUBLIC_FRAPPE_METHODS_PROJECTS=ropopa.api.projects.get_projects
NUXT_PUBLIC_FRAPPE_METHODS_EVENTS=ropopa.api.events.get_events
NUXT_FRAPPE_INQUIRY_METHOD=ropopa.api.inquiries.create
```

After changing `.env`, restart the Nuxt development server.

### Expected list response

Each content method should return a list in Frappe's `message` field (the normal Frappe method response), or return a list directly. The fields should match the examples in `app/data/site.js`:

- Services: `slug`, `category`, `icon`, `titleEn`, `titleFa`, `shortEn`, `shortFa`, `descriptionEn`, `descriptionFa`, `image`
- Products: `slug`, `category`, `titleEn`, `titleFa`, `model`, `textEn`, `textFa`, `image`
- Projects: `slug`, `titleEn`, `titleFa`, `categoryEn`, `categoryFa`, `descriptionEn`, `descriptionFa`, `image`
- Events: `slug`, `titleEn`, `titleFa`, `date`, `locationEn`, `locationFa`, `textEn`, `textFa`, `image`

The contact form sends `name`, `email`, `phone`, `company`, `subject`, `message` and `source` to `NUXT_FRAPPE_INQUIRY_METHOD`. Your Frappe method should validate and store these values. Until a method is configured, the form will show a clear connection warning instead of pretending the inquiry was saved.

### Important deployment note

The server proxy uses an allowlist. Do not remove that check or accept arbitrary Frappe method names from the browser. Configure HTTPS, your Frappe site URL, authentication and CSRF handling for the production environment.

## Main structure

```text
app/
  app.vue
  assets/css/main.css
  components/
  composables/
  data/
  layouts/default.vue
  pages/
server/
  api/frappe/[method].js
  api/inquiry.post.js
  utils/frappe.js
public/
  favicon.svg
nuxt.config.js
```

## Useful commands

```bash
npm run dev
npm run build
npm run preview
```
