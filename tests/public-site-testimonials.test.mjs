import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import {
  renderPublicSite,
  withPublicSiteLocale,
} from "./helpers/public-site-render.mjs";

const { getLizTasconFixture } =
  await import("../lib/public-site/fixtures/liz-tascon.ts");
const { NailoraSite } =
  await import("../components/public-site/nailora/site.tsx");
const { NailoraTestimonials } =
  await import("../components/public-site/nailora/sections/testimonials.tsx");
const region = (html) =>
  html.slice(
    html.indexOf('id="testimonials"'),
    html.indexOf('aria-labelledby="closing-title"'),
  );

for (const locale of ["es", "en"]) {
  test(`${locale}: reviews keep Spanish text, localized service captions and the Google link`, () =>
    withPublicSiteLocale(locale, async () => {
      const content = await getLizTasconFixture();
      const html = renderPublicSite(createElement(NailoraSite, { content }));
      const section = region(html);
      assert.ok(
        html.indexOf('id="services-title"') <
          html.indexOf('id="testimonials-title"'),
      );
      assert.doesNotMatch(section, /<blockquote\b/);
      assert.equal([...section.matchAll(/<figcaption\b/g)].length, 4);
      assert.equal([...section.matchAll(/<img\b/g)].length, 4);
      assert.equal([...section.matchAll(/<a\b/g)].length, 1);
      for (const item of content.testimonials.items) {
        assert.ok(
          section.includes(`<p lang="es">${renderPublicSite(item.quote)}</p>`),
        );
        assert.ok(section.includes(renderPublicSite(item.service)));
        assert.ok(section.includes(`src="${item.image.src}"`));
      }
      assert.equal([...section.matchAll(/lang="es"/g)].length, 4);
      assert.ok(section.includes('target="_blank" rel="noopener noreferrer"'));
      assert.ok(
        section.includes(
          content.testimonials.action.href.replaceAll("&", "&amp;"),
        ),
      );
      const label = locale === "es" ? "Ver todas" : "View all";
      const reviews =
        locale === "es" ? "las opiniones en Google" : "reviews on Google";
      assert.ok(section.includes(`>${label}</span>`));
      assert.ok(section.includes(`aria-label="${label} ${reviews}"`));
      assert.doesNotMatch(
        section,
        /wa\.me|tel:|referencia|reference|Daniela|Priscila|Dayron|Rosa/,
      );
      assert.doesNotMatch(
        JSON.stringify(content.structuredData),
        /aggregateRating|reviewBody/,
      );
      const servicePage = renderPublicSite(
        createElement(NailoraSite, { content, page: "services" }),
      );
      assert.doesNotMatch(servicePage, /id="testimonials"/);
    }));

  test(`${locale}: testimonials support omitted/empty content, odd collections and replacement photos`, () =>
    withPublicSiteLocale(locale, async () => {
      const { testimonials } = await getLizTasconFixture();
      for (const value of [undefined, { ...testimonials, items: [] }])
        assert.equal(
          renderPublicSite(
            createElement(NailoraTestimonials, { testimonials: value }),
          ),
          "",
        );
      for (const count of [1, 3, 5]) {
        const items = Array.from({ length: count }, (_, i) => ({
          id: `review-${i}`,
          quote: `Original excerpt ${i}`,
          service: `Service ${i}`,
          ...(i === 0
            ? {
                image: {
                  src: "/replacement.webp",
                  alt: "Replacement service photo",
                },
              }
            : {}),
        }));
        const html = renderPublicSite(
          createElement(NailoraTestimonials, {
            testimonials: {
              ...testimonials,
              title: "Different title",
              emphasis: "Different emphasis",
              items,
              action: {
                label: "Read more",
                href: "https://example.com/reviews",
              },
            },
          }),
        );
        assert.equal([...html.matchAll(/<p lang="es">/g)].length, count);
        assert.equal([...html.matchAll(/<img\b/g)].length, 1);
        assert.ok(html.includes('href="https://example.com/reviews"'));
        assert.ok(html.includes("Different title"));
        assert.ok(html.includes("Replacement service photo"));
        assert.doesNotMatch(html, /Liz|google\.com/);
      }
    }));
}
