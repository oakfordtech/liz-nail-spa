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
const { NailoraGallery } =
  await import("../components/public-site/nailora/sections/gallery.tsx");
const render = (content) =>
  renderPublicSite(createElement(NailoraSite, { content }));

for (const locale of ["es", "en"]) {
  test(`${locale}: the complete template preserves navigation and fixed platform credit`, () =>
    withPublicSiteLocale(locale, async () => {
      const content = await getLizTasconFixture();
      const html = render({
        ...content,
        footer: { ...content.footer, attribution: "EDITOR CREDIT OVERRIDE" },
      });
      assert.doesNotMatch(html, /EDITOR CREDIT OVERRIDE/);
      const menuTargets = ["#home", "#about", "#services", "#visit"];
      assert.deepEqual(
        content.navigation.items.map((item) => item.href),
        menuTargets,
      );
      assert.equal(
        content.navigation.items[0].label,
        locale === "es" ? "Inicio" : "Home",
      );
      assert.doesNotMatch(html, /href="#gallery"/);
      const menus = [
        ...html.matchAll(
          /<nav\b[^>]*(?:class="(?:desktopNavigation|mobileNavigation)"|aria-labelledby="footer-menu-title")[^>]*>([\s\S]*?)<\/nav>/g,
        ),
      ];
      assert.equal(menus.length, 3);
      for (const [, menu] of menus) {
        assert.deepEqual(
          [...menu.matchAll(/href="([^"]+)"/g)]
            .slice(0, menuTargets.length)
            .map((match) => match[1]),
          menuTargets,
        );
      }
      assert.ok(html.includes(content.business.name));
      assert.match(html, /id="site-title"/);
      assert.match(html, /id="about-title"/);
      assert.match(html, /id="catalog-title"/);
      assert.match(html, /id="closing-title"/);
      assert.equal([...html.matchAll(/<main\b/g)].length, 1);
      assert.equal([...html.matchAll(/<footer\b/g)].length, 1);
      assert.ok(
        html.indexOf('id="about-title"') < html.indexOf('id="services-title"'),
      );
      assert.ok(html.indexOf("</main>") < html.indexOf("<footer"));
      assert.match(html, /href="https:\/\/www.oakford.tech\/"/);
      assert.match(html, /fill="currentColor"/);
      assert.equal(
        [...html.matchAll(/class="servicePrice"/g)].length,
        content.services.categories.reduce(
          (count, category) =>
            count + category.items.filter((item) => item.price).length,
          0,
        ),
      );
      assert.equal([...html.matchAll(/class="brandLogo"/g)].length, 2);
      assert.match(html, /href="https:\/\/wa\.me\/34672418216"/);
      assert.match(html, />WhatsApp<\/a>/);
    }));

  test(`${locale}: changed business inputs render without changing the template`, () =>
    withPublicSiteLocale(locale, async () => {
      const content = await getLizTasconFixture();
      const html = render({
        ...content,
        branding: { primary: "#135E4A" },
        business: {
          name: "Changed business",
          descriptor: "Changed descriptor",
        },
        hero: { ...content.hero, title: "Changed introduction" },
        services: {
          ...content.services,
          categories: content.services.categories
            .slice(0, 1)
            .map((category) => ({
              ...category,
              items: category.items
                .slice(0, 1)
                .map((item) => ({ ...item, price: undefined })),
            })),
        },
        gallery: {
          ...content.gallery,
          images: content.gallery.images.slice(0, 1),
        },
        footer: { ...content.footer, socialLinks: [] },
      });
      assert.ok(html.includes("Changed business"));
      assert.ok(html.includes("Changed descriptor"));
      assert.ok(html.includes("Changed introduction"));
      assert.doesNotMatch(html, /class="brandLogo"/);
      assert.doesNotMatch(
        html.slice(html.indexOf("<footer")),
        /href="https:\/\/wa\.me\//,
      );
      assert.match(html, /--nailora-button:#135E4A/);
      assert.doesNotMatch(
        html,
        /class="servicePrice"|<address>|class="infoBar"/,
      );
      assert.equal([...html.matchAll(/class="serviceItem"/g)].length, 1);
      assert.equal([...html.matchAll(/class="gallerySlide"/g)].length, 1);
    }));

  test(`${locale}: optional sections and contact details render only when supplied`, () =>
    withPublicSiteLocale(locale, async () => {
      const content = await getLizTasconFixture();
      const html = render({
        ...content,
        business: {
          name: content.business.name,
          descriptor: content.business.descriptor,
        },
        hero: { ...content.hero, action: content.navigation.action },
        services: { ...content.services, categories: [] },
        gallery: { ...content.gallery, images: [] },
        footer: { ...content.footer, socialLinks: [] },
      });
      assert.doesNotMatch(
        html,
        /id="(?:services|services-title|catalog-title|gallery|gallery-title)"/,
      );
      assert.doesNotMatch(html, /href="#(?:services|gallery)"/);
      assert.doesNotMatch(html, /class="(?:footerGrid|footerDetail|infoBar)"/);
    }));

  test(`${locale}: four CTA destinations remain independent`, () =>
    withPublicSiteLocale(locale, async () => {
      const content = await getLizTasconFixture();
      for (const slot of ["navigation", "hero", "closing", "footer"]) {
        content[slot] = {
          ...content[slot],
          action: { label: `Action ${slot}`, href: `/test-${slot}` },
        };
      }
      const html = render(content);
      const regions = {
        navigation: html.slice(0, html.indexOf("</header>")),
        hero: html.slice(
          html.indexOf('id="site-title"'),
          html.indexOf('id="gallery"'),
        ),
        closing: html.slice(
          html.indexOf('aria-labelledby="closing-title"'),
          html.indexOf("</main>"),
        ),
        footer: html.slice(html.indexOf("<footer")),
      };
      for (const [slot, region] of Object.entries(regions)) {
        assert.ok(region.includes(`href="/test-${slot}"`));
        assert.ok(region.includes(`Action ${slot}`));
        for (const other of Object.keys(regions).filter(
          (value) => value !== slot,
        ))
          assert.ok(!region.includes(`Action ${other}`));
      }
    }));

  test(`${locale}: skip link targets a focusable main landmark`, () =>
    withPublicSiteLocale(locale, async () => {
      const html = render(await getLizTasconFixture());
      assert.match(html, /href="#main-content"/);
      assert.match(html, /<main[^>]*id="main-content"[^>]*tabindex="-1"/);
      assert.ok(html.indexOf('href="#main-content"') < html.indexOf("<header"));
      assert.ok(
        html.includes(locale === "es" ? "Ir al contenido" : "Skip to content"),
      );
    }));

  test(`${locale}: the gallery handles empty, single and multiple image collections`, () =>
    withPublicSiteLocale(locale, async () => {
      const { gallery } = await getLizTasconFixture();
      for (const count of [0, 1, 2, gallery.images.length]) {
        const html = renderPublicSite(
          createElement(NailoraGallery, {
            gallery: { ...gallery, images: gallery.images.slice(0, count) },
          }),
        );
        assert.equal([...html.matchAll(/<img\b/g)].length, count);
        if (count === 0) assert.equal(html, "");
        else assert.match(html, /id="gallery-title"/);
        if (count < 2)
          assert.doesNotMatch(html, /aria-controls="gallery-viewport"/);
        else
          assert.equal(
            [...html.matchAll(/aria-controls="gallery-viewport"/g)].length,
            2,
          );
      }
    }));
}
