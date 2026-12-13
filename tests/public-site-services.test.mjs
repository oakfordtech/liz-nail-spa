import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import {
  renderPublicSite,
  withPublicSiteLocale,
} from "./helpers/public-site-render.mjs";

const { NailoraSite } =
  await import("../components/public-site/nailora/site.tsx");
const { getLizTasconFixture } =
  await import("../lib/public-site/fixtures/liz-tascon.ts");
// The supplied price card, including the two variable-priced extras.
const expected = {
  manicure: [12, 19, 16.99, 26.99, 38, 15, 5],
  pedicure: [16, 25, 20.99, 39, 29, 15, 10],
  packs: [25, 35.99, 50, 65, 90, 100, 65, 70, 68, 60],
  extensions: [70, 60, 45, 20, 39.99, 15],
  men: [15, 27, 28, 35],
  extras: [5, 4.5, 1, 3.5, 5, null, null, 3.5],
};

for (const locale of ["es", "en"]) {
  test(`${locale}: category overview and full service page share the complete supplied menu`, () =>
    withPublicSiteLocale(locale, async () => {
      const homeHref = locale === "es" ? "/" : "/en/";
      const servicesHref = locale === "es" ? "/servicios/" : "/en/services/";
      const content = await getLizTasconFixture(servicesHref);
      assert.deepEqual(
        content.services.categories.map(({ id }) => id),
        Object.keys(expected),
      );
      const overview = renderPublicSite(
        createElement(NailoraSite, { content }),
      );
      const page = renderPublicSite(
        createElement(NailoraSite, { content, page: "services", homeHref }),
      );
      assert.equal(
        [...overview.matchAll(/class="serviceItem categoryRow"/g)].length,
        6,
      );
      assert.doesNotMatch(
        overview,
        /categoryPhotoCard|class="categoryMeta"|class="servicePrice"/,
      );
      for (const [, row] of overview.matchAll(
        /<a[^>]*class="serviceItem categoryRow"[^>]*>(.*?)<\/a>/gs,
      ))
        assert.doesNotMatch(row, /<svg\b|<p\b/);

      assert.ok(
        overview.indexOf(`href="${servicesHref}"`) <
          overview.indexOf('class="categoryList"'),
      );
      assert.equal(
        [...overview.matchAll(/class="categoryRowDescription"/g)].length,
        0,
      );
      assert.doesNotMatch(page, /class="categoryGallery"|categoryPhotoCard/);
      assert.equal([...page.matchAll(/<h1\b/g)].length, 1);
      assert.equal([...page.matchAll(/class="serviceItem"/g)].length, 42);
      assert.doesNotMatch(page, /id="about"|id="gallery"|<details\b/);
      assert.ok(page.includes(`href="${homeHref}#home"`));
      assert.ok(page.includes(`href="${homeHref}#about"`));
      assert.match(page, /href="#catalog-title"/);
      assert.ok(page.includes(`href="${homeHref}#services"`));
      for (const category of content.services.categories) {
        assert.equal(category.items.length, expected[category.id].length);
        assert.ok(
          overview.includes(`aria-describedby="category-${category.id}-count"`),
        );
        assert.ok(
          overview.includes(
            `id="category-${category.id}-count" class="categoryCountLabel">${category.items.length} ${locale === "es" ? "servicios" : "services"}</span>`,
          ),
        );
        const group = page.slice(
          page.indexOf(`id="catalog-${category.id}"`),
          page.indexOf(
            "</section>",
            page.indexOf(`id="catalog-${category.id}"`),
          ),
        );
        const heading = group.slice(
          group.indexOf("<h2"),
          group.indexOf("</h2>"),
        );
        assert.match(heading, /<span aria-hidden="true" class="categoryIcon"/);
        assert.ok(
          heading.endsWith(`</span>${renderPublicSite(category.name)}`),
        );
        assert.doesNotMatch(group, /<p\b|<img\b|servicePreview/);
        assert.ok(
          !overview.includes(
            `aria-describedby="category-${category.id}-description"`,
          ),
        );
        assert.ok(
          overview.includes(`href="${servicesHref}#catalog-${category.id}"`),
        );
        assert.ok(page.includes(`id="catalog-${category.id}"`));
        const rows = [...group.matchAll(/<li\b[^>]*>(.*?)<\/li>/gs)];
        assert.equal(rows.length, category.items.length);
        category.items.forEach((item, index) => {
          const amount = expected[category.id][index];
          const price =
            amount === null
              ? locale === "es"
                ? "Consúltanos"
                : "Ask us"
              : new Intl.NumberFormat(locale, {
                  style: "currency",
                  currency: "EUR",
                }).format(amount);
          assert.equal(item.price, price);
          const row = rows[index][1];
          assert.ok(
            row.includes(`<h3>${renderPublicSite(item.name)}</h3>`),
            item.id,
          );
          assert.ok(
            row.includes(`class="servicePrice">${price}</span>`),
            item.id,
          );
        });
      }
      const ids = new Set(
        [...page.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]),
      );
      for (const [, anchor] of page.matchAll(/href="#([^"]+)"/g))
        assert.ok(ids.has(anchor), anchor);
      assert.ok(page.includes(`href="${content.services.catalogAction.href}"`));
    }));
}

for (const locale of ["es", "en"]) {
  test(`${locale}: category counts follow the supplied items and the rolling action stays decorative`, () =>
    withPublicSiteLocale(locale, async () => {
      const content = await getLizTasconFixture();
      const category = content.services.categories[0];
      content.services.categories = [
        { ...category, items: category.items.slice(0, 1) },
      ];
      const html = renderPublicSite(createElement(NailoraSite, { content }));
      assert.ok(
        html.includes(
          `id="category-${category.id}-count" class="categoryCountLabel">1 ${locale === "es" ? "servicio" : "service"}</span>`,
        ),
      );
      assert.ok(
        html.includes(
          `class="categoryViewAll" aria-hidden="true">${locale === "es" ? "Ver todos" : "View all"}</span>`,
        ),
      );
      assert.match(html, /class="servicesDecorations" aria-hidden="true"/);
    }));
}
