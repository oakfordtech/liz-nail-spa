# Liz Tascón landing

Standalone public landing for Liz Tascón Nail Spa while Vinna's appointment
workflow is developed. Spanish is served directly at `/`; English is at `/en/`. The full service menu
is at `/servicios/` and `/en/services/`, linked from the landing category cards.
The business content, owner-supplied service menu, photographs, logos, Nailora styles and
Oakford attribution were copied from Vinna's current working tree.

Vinna is retained unchanged. This repository is an independent snapshot, not a
shared package or automatic synchronization: approved content changes must be
carried to the other copy deliberately until the sites are reunited.

## Setup

Use Node.js 26 and Corepack. pnpm and dependency versions are pinned.

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm check
corepack pnpm build
corepack pnpm test:export
```

The build generates `out/`, containing static HTML, CSS, JavaScript, fonts and
images. It needs no running application server, database, credentials or backend.
The optional development command is `corepack pnpm dev` on port 3001, leaving
Vinna's port 3000 available. The user starts and manages servers.

## Deploy to Vercel

1. Create a GitHub repository from this directory and import it into Vercel.
   Keep the project root at the repository root. `vercel.json` specifies the
   install and build commands; Node.js is `26.x`. Leave the Output Directory
   override disabled: Vercel's Next.js integration detects the static export
   automatically. The local export is still generated in `out/`.
2. For Production only, set `SITE_URL` to the final HTTPS origin, without a path.
   This is public configuration, not a credential. No Vinna environment variables
   or Vercel integration tokens are needed by the site.
3. Build a preview and review both languages, mobile/desktop layouts, the menu,
   carousel, focus, images, map and contact links before publishing.
4. Use the project's stable production `vercel.app` URL, or an approved custom
   domain if available. Verify canonical/hreflang tags, `robots.txt`, `sitemap.xml`,
   structured data and social sharing on that URL.

Without `SITE_URL`, the pages render normally with `noindex` and omit canonical,
hreflang and absolute sharing URLs. Vercel Preview builds remain `noindex` even
if the origin is configured. A Production build with `SITE_URL` enables indexing
and creates the domain-specific SEO fields and sitemap. Rebuild after changing
the domain or content. Canonical URLs are configured, not inferred from a request.

## Migration boundary

The site keeps Next.js, React, next-intl, Tailwind's reset/utilities, Embla and
Lucide at Vinna's installed versions. Retaining the existing rendering system
avoids a framework rewrite. Next.js static export serves the same pre-rendered
content; the menu and gallery retain their browser interactions.

Only integration points were adapted: the preview wrapper and session guard were
replaced with public static routes; native links/buttons replace the former
shared controls; a local next-intl provider supplies the existing translations.
The styles include the control layout/borders that those shared controls supplied.
Arx, Convex, authentication, tenancy, administration, preview tooling, private
artifacts, peer patches and Vinna's history are excluded.

Images use the existing WebP/SVG files directly because there is no image server
in a static export. Fonts keep the same Next.js self-hosted font integration;
the build downloads them, but visitors fetch the built font files from the site.
Unused originals are kept in `assets/liz-tascon/`, outside the exported `public/` directory.

## Content and checks

- `messages/es` and `messages/en`: accepted business copy and interface labels.
- `lib/public-site/fixtures/liz-tascon.ts`: business content, assets and links.
- `lib/public-site/fixtures/liz-tascon-services.ts`: service order and prices in euros.
- `lib/public-site/routes.ts`: public paths for navigation, metadata and the sitemap.
- `components/public-site/nailora`: the retained presentation and interactions.
- `lib/seo.ts`, `app/robots.ts`, `app/sitemap.ts`: build-time publication metadata.

Unit/render tests retain the existing es/en coverage of content, optional sections,
independent actions, gallery cardinality, skip links and JSON-LD serialization.
Export tests inspect the actual generated HTML, asset paths, locale, prices,
anchors and publication metadata. These checks do not prove browser layout,
hydration, keyboard/touch behavior or external account availability.

The salon uses `+34 627 27 31 18` for WhatsApp and the phone number in structured
data. Verify that the WhatsApp link opens the salon's chat on a device with WhatsApp.

Service descriptions remain neutral until Liz confirms what express/full options
include. This extraction does not add booking or change those business facts.
