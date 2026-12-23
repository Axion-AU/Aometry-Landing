# Aometry

The standalone product website for **Aometry**, an operating system for autonomous businesses, built by **Axion Ventures**.

Aometry turns business objectives into continuous, coordinated action. It keeps organisational context, coordinates AI agents, verifies outcomes independently and learns from what happened. This site introduces the product, explains the closed-loop operating model and collects early access interest.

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

- `src/config.ts` holds the site name, descriptions, parent company and early access address.
- `astro.config.mjs` holds the canonical origin as `site`. **It is currently provisional (`https://aometry.com`).** Change it to the real deployment URL before publishing. Canonical tags, Open Graph URLs, the sitemap and robots.txt all follow it.
- Homepage structured data (Organization, WebSite, SoftwareApplication, FAQPage) is generated in `src/pages/index.astro` from the same FAQ content that is rendered on the page.

## Early access

The form uses a `mailto:` action. It opens a draft in the visitor's email app and the site stores nothing. `SITE.earlyAccessEmail` is currently provisional (`early-access@aometry.com`).

Before launch this needs one of:

1. A confirmed mailbox at that address, or
2. A real intake endpoint (form service or a small serverless function) wired to the form.

It also needs a privacy notice describing what is collected, where it is stored and how long it is kept. The on-page note should then be updated, since it currently explains the interim mechanism honestly.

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

Set the production domain in Cloudflare, then update `site` in `astro.config.mjs` and rebuild.

## Verification

- `npm run build` and `npm run check` pass with no errors or warnings.
- Rendered and inspected at 320, 360, 390, 768, 1024 and 1440 px. No horizontal overflow.
- No client-side JavaScript is emitted; the only script in the built page is the JSON-LD block.
- Text colour pairs meet WCAG AA contrast.

## Outstanding requirements

- Confirm the production domain and early access email address.
- Connect a real early access intake service and publish a privacy policy.
- Add social profile URLs to the structured data if Axion Ventures has them.
- Deploy the site. This repository has not been deployed anywhere.
- Review legal and brand copy before a public launch.
- Dependency audit: Astro 7.5.3 pulls build-time advisories in `svgo`/`domutils`. Track upstream fixes rather than forcing the suggested downgrade to Astro 5.

## References

`references/` contains the original brand and website concepts supplied for this build. They are design inputs and are not used by the site at runtime.
