# Aometry

The standalone product website for **Aometry**, an operating system for autonomous businesses, built by **Axion Ventures**.

Aometry turns business objectives into continuous, coordinated action. It keeps organisational context, coordinates AI agents, verifies outcomes independently and learns from what happened. This site introduces the product, explains the closed-loop operating model and routes enquiries to Axion Ventures. There is no sign-up or early access list.

## Stack

- [Astro](https://astro.build) 7 with TypeScript, static output
- No UI framework, no client-side JavaScript
- Self-hosted Sora and Instrument Sans (latin subsets)
- Cloudflare Pages compatible as plain static assets

## Commands

| Command           | Action                                         |
| ----------------- | ---------------------------------------------- |
| `npm install`     | Install dependencies                           |
| `npm run dev`     | Start the local dev server at `localhost:4321`  |
| `npm run build`   | Build the production site to `dist/`            |
| `npm run preview` | Preview the production build locally           |
| `npm run check`   | Run Astro and TypeScript diagnostics            |

## Structure

```
.
├── public/                 Static assets copied as-is
│   ├── fonts/              Self-hosted woff2 subsets
│   ├── _headers            Cloudflare Pages security and cache headers
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── og.png              1200x630 social card
│   └── llms.txt            Concise machine-readable product summary
├── references/             Original brand concepts (not used by the build)
├── src/
│   ├── components/
│   │   ├── FeatureIcon.astro
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   ├── HeroScene.astro
│   │   ├── Logo.astro
│   │   ├── ResponsibilityLoop.astro
│   │   └── RouteMarker.astro
│   ├── layouts/BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── 404.astro
│   │   ├── robots.txt.ts
│   │   └── sitemap.xml.ts
│   ├── styles/global.css
│   └── config.ts
├── astro.config.mjs
└── package.json
```

## Design system

The identity comes from the supplied Aometry brand concepts and is carried through the site as a small set of tokens and motifs.

- **Colour:** royal blue `#0B57D0`, signal yellow `#FFC61A`, deep navy `#12212F`, pale blue surfaces `#EAF3FC`, white.
- **Type:** Sora 700 for display and headings, Instrument Sans for body and UI.
- **Motifs:** the forward route mark, dashed route lines, station dots, yellow section bars, chamfered panel corners and the illustrated Route Marker.
- **Restraint:** flat colour only. No gradients, glows, invented dashboards, testimonials, logos or statistics.

The Route Marker is a reusable SVG component with three states: `execute`, `verify` and `blocked`. All states share the same body, face, legs and palette, so the character stays consistent as it is reused.

## Content and configuration

- `src/config.ts` holds the site name, descriptions, parent company, parent URL and contact route.
- `astro.config.mjs` holds the canonical origin as `site` (`https://aometry.axionventures.com.au`). Canonical tags, Open Graph URLs, the sitemap and robots.txt all follow it.
- Homepage structured data (Organization, WebSite, SoftwareApplication, FAQPage) is generated in `src/pages/index.astro` from the same FAQ content that is rendered on the page.

## Contact and availability

Aometry is in development and is not available for sign-up. There is no early access intake service. Contact calls to action link to the existing Axion Ventures contact route: `https://axionventures.com.au/contact`.

The updates form posts to the local `/api/newsletter` route. `public/_worker.js` forwards the email address to the Axion double opt-in newsletter intake at `https://axionventures.com.au/api/newsletter` with `source=aometry-landing` and `interests=products`. No Resend key is stored in this repository or project. Confirmation, welcome list membership and unsubscribe are handled by the Axion Worker and Resend. `public/_routes.json` limits the Pages Function to `/api/newsletter`.

## SEO, AEO and GEO

- Unique title, description, canonical URL, Open Graph and Twitter metadata
- JSON-LD for the organisation, website, product and FAQ
- Generated `sitemap.xml` and `robots.txt`
- `llms.txt` for answer engines and agents
- Semantic headings, a visible FAQ and direct product definitions in the copy
- Social card at `public/og.png` (1200x630)

## Deployment

Cloudflare Pages:

- Build command: `npm run build`
- Output directory: `dist`
- No adapter is needed because the output is fully static.
- `public/_headers` is copied to `dist/_headers` and applies security and font-cache headers.
- `public/_worker.js` is copied to `dist/_worker.js` and handles `/api/newsletter` as the Pages Function.
- `public/_routes.json` is copied to `dist/_routes.json` and restricts the Function to `/api/newsletter`.

Deploy with `npx wrangler pages deploy dist --project-name aometry-landing` and bind `aometry.axionventures.com.au` to that project.

## Verification

- `npm run build` and `npm run check` pass with no errors or warnings.
- Rendered and inspected at 320, 360, 390, 768, 1024 and 1440 px. No horizontal overflow.
- No client-side JavaScript is emitted; the only script in the built page is the JSON-LD block.
- Text colour pairs meet WCAG AA contrast.

## Outstanding requirements

- Confirm whether a dedicated Aometry contact route or intake service is wanted.
- Add social profile URLs to the structured data if Axion Ventures has them.
- Deploy the site. This repository has not been deployed anywhere.
- Review legal and brand copy before a public launch.
- Dependency audit: Astro 7.5.3 pulls build-time advisories in `svgo`/`domutils`. Track upstream fixes rather than forcing the suggested downgrade to Astro 5.

## References

`references/` contains the original brand and website concepts supplied for this build. They are design inputs and are not used by the site at runtime.
