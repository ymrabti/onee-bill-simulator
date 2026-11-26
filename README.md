# Moroccan Water & Electricity Bill Simulator (ONEE Model)

A complete Next.js + TypeScript + Tailwind CSS application simulating Moroccan tiered utility bills (نظام الأشطر) for Electricity (6 tranches) and Potable Water (5 tranches).

## Features
- **Progressive & Selective Billing Logic**: Automatically switches between progressive billing (<= 150 kWh for Electricity, <= 12 m³ for Water) and selective billing.
- **Tranche-by-Tranche Breakdown**: Granular view of units consumed, unit price (MAD), and subtotal per tier.
- **Clean On-Screen Receipt Preview**: Modern itemized breakdown including fixed fees, Assainissement, TPPAN, and TVA.
- **Official ONEE Print Layout**: Clicking **Imprimer Facture ONEE** formats the printed page into the bilingual French/Arabic ONEE invoice model complete with meter index readings, rubriques table, and detachable bottom payment stub (*Talon de paiement*).

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Optionally configure the canonical site origin (defaults to `https://onee-bill-simulator.pages.dev`):
```bash
cp .env.example .env.local
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## SEO

Search metadata is centralised in [`src/lib/seo.ts`](src/lib/seo.ts), so titles, description, keywords and the canonical URL are defined once:

- **Metadata** (`src/app/layout.tsx`): title/description, French + Arabic keywords, `lang="fr-MA"`, canonical link, `hreflang`, Open Graph/Twitter cards (1200×630 `public/og-image.png`), geo tags for Morocco (`geo.region=MA`), and crawl directives.
- **Structured data**: JSON-LD graph with `WebSite`, `Organization`, `WebApplication` (free, `MAD`, area served Morocco) and `FAQPage`. FAQ answers are shared between the JSON-LD and the visible FAQ section through `FAQ_ITEMS`.
- **Crawlable content**: an explanation section (French + Arabic), the published electricity/water tier tables (rendered from the same constants used by the calculator), an in-page section nav, FAQ accordions and a footer with the covered Moroccan cities.
- **Generated files**: `src/app/sitemap.ts` → `/sitemap.xml`, `src/app/robots.ts` → `/robots.txt`, `src/app/manifest.ts` → `/manifest.webmanifest`, `src/app/icon.svg` → favicon.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin (no trailing slash). Used for canonical links, OG URLs, sitemap and robots. |
| `NEXT_PUBLIC_BASE_PATH` | Optional sub-path (GitHub Pages uses `/onee-bill-simulator`). |

Both deployment jobs in `.github/workflows/deploy.yml` set `NEXT_PUBLIC_SITE_URL` to their own origin so each build is self-canonical. When you move to a custom domain, set `NEXT_PUBLIC_SITE_URL` there and update it in the workflow.

To target new search queries, extend `SITE_KEYWORDS`, `TARGET_CITIES` and `FAQ_ITEMS` in [`src/lib/seo.ts`](src/lib/seo.ts); the visible sections and the structured data update automatically.
