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
2. Assign `liztascon.vinna.studio` to Production. Builds with
   `VERCEL_ENV=production` default to `https://liztascon.vinna.studio`.
   An explicit `SITE_URL` takes precedence. Remove any old origin or update it
   to the current HTTPS origin without a path. If Vercel system variables are
   disabled, set `SITE_URL` for Production explicitly.
3. Build a preview and review both languages, mobile/desktop layouts, the menu,
   carousel, focus, images, map and contact links before publishing.
4. After a fresh production build, check that `/robots.txt` links to
   `https://liztascon.vinna.studio/sitemap.xml` and that the sitemap lists the
   four public pages. Verify canonical and language links, structured data and
   social sharing. Redirect the old production hostname to the new domain,
   preserving paths. Submit the sitemap in the verified Search Console property.

Local builds without `SITE_URL` and all Vercel Preview builds use `noindex`
and an empty sitemap. To check the production export locally with the default
domain, run both commands with the same environment. Rebuild after changing
the domain or content.

```sh
VERCEL_ENV=production corepack pnpm build
VERCEL_ENV=production corepack pnpm test:export
```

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

## Deferred legal review

The user deferred the privacy, cookie and legal-notice work. Read
[the legal readiness review](docs/legal-readiness.md) when resuming: it records
the findings, official sources, missing operator information and remaining
hosting/browser checks. No legal pages or consent controls have been published.
