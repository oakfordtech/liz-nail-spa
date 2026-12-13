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
const { NailoraServiceCatalog } =
  await import("../components/public-site/nailora/sections/services.tsx");
const render = (content) =>
  renderPublicSite(createElement(NailoraSite, { content }));

for (const locale of ["es", "en"]) {
  test(`${locale}: booking, catalogue and text links have distinct roles`, () =>
    withPublicSiteLocale(locale, async () => {
      const content = await getLizTasconFixture();
      const html = render(content);
      const hero = html.slice(
        html.indexOf('id="site-title"'),
        html.indexOf('id="gallery"'),
      );
      assert.equal(content.hero.action.href, content.closing.action.href);
      assert.equal(content.navigation.action.href, content.closing.action.href);
      assert.match(hero, /class="[^"]*\bprimaryAction actionWithIcon"/);
      assert.ok(hero.includes(`href="${content.hero.action.href}"`));
      assert.doesNotMatch(hero, /class="textAction"/);
      const overview = html.slice(
        html.indexOf('id="services"'),
        html.indexOf('id="testimonials"'),
      );
      assert.match(overview, /class="[^"]*\bsecondaryAction\s*"/);
      assert.doesNotMatch(overview, /class="actionIcon"/);
      const label = content.services.pageAction.label;
      assert.ok(
        overview.includes(
          `<span class="actionLabel"><span>${label}</span><span aria-hidden="true">${label}</span></span>`,
        ),
      );
      const closing = html.slice(
        html.indexOf('aria-labelledby="closing-title"'),
        html.indexOf("</main>"),
      );
      assert.match(closing, /class="[^"]*\binverseAction actionWithIcon"/);
      const footer = html.slice(html.indexOf("<footer"));
      assert.doesNotMatch(footer, /class="secondaryAction|class="actionLabel"/);
      assert.match(footer, /<address><a class="footerAddressLink"/);
      assert.ok(footer.includes(`href="${content.footer.action.href}"`));
      assert.ok(footer.includes(`aria-label="${content.footer.action.label}:`));
      assert.doesNotMatch(footer, /class="textAction"/);
      assert.doesNotMatch(html, /callPulse|href="tel:/);
    }));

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
      assert.doesNotMatch(html, /id="catalog-title"/);
      assert.ok(html.includes(content.services.pageAction.href));
      assert.match(html, /id="closing-title"/);
      assert.equal([...html.matchAll(/<main\b/g)].length, 1);
      assert.equal([...html.matchAll(/<footer\b/g)].length, 1);
      assert.ok(
        html.indexOf('id="about-title"') < html.indexOf('id="services-title"'),
      );
      assert.ok(html.indexOf("</main>") < html.indexOf("<footer"));
      assert.match(html, /href="https:\/\/www.oakford.tech\/"/);
      assert.match(html, /fill="currentColor"/);
      assert.equal([...html.matchAll(/class="servicePrice"/g)].length, 0);
      assert.equal([...html.matchAll(/class="brandLogo"/g)].length, 2);
      const whatsappLinks = [
        ...html.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g),
      ];
      assert.deepEqual(
        new Set(whatsappLinks.map(([, href]) => href)),
        new Set(["https://wa.me/34627273118"]),
      );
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
          catalogAction: undefined,
          catalogDescription: undefined,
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
      assert.equal([...html.matchAll(/class="serviceItem"/g)].length, 0);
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

  test(`${locale}: the floating WhatsApp link uses its own business destination and is optional`, () =>
    withPublicSiteLocale(locale, async () => {
      const content = await getLizTasconFixture();
      const business = {
        ...content.business,
        name: "Test salon",
        telephone: "+442079460123",
        whatsappHref: "https://wa.me/442079460124",
      };
      const html = render({ ...content, business });
      const control = html.slice(
        html.indexOf('class="whatsappButtonContainer"'),
      );
      assert.match(control, /href="https:\/\/wa\.me\/442079460124"/);
      assert.match(
        control,
        /<span class="whatsappPulse" aria-hidden="true"><\/span>/,
      );
      assert.ok(
        control.includes(
          `aria-label="${locale === "es" ? "Escribir a Test salon por WhatsApp" : "Message Test salon on WhatsApp"}"`,
        ),
      );
      assert.doesNotMatch(control, /href="tel:|wa\.me\/442079460123/);
      const withoutWhatsApp = render({
        ...content,
        business: { ...business, whatsappHref: undefined },
      });
      assert.doesNotMatch(withoutWhatsApp, /class="whatsappButtonContainer"/);
      const withoutPhone = render({
        ...content,
        business: { ...business, telephone: undefined },
      });
      assert.match(withoutPhone, /class="whatsappButtonContainer"/);
    }));

  test(`${locale}: About renders ordered non-interactive highlights above its photo and supports no highlights`, () =>
    withPublicSiteLocale(locale, async () => {
      const content = await getLizTasconFixture();
      const html = render(content);
      const about = html.slice(
        html.indexOf('id="about"'),
        html.indexOf('id="services"'),
      );
      assert.ok(about.includes(content.about.eyebrow));
      assert.equal([...about.matchAll(/class="aboutHighlight"/g)].length, 3);
      for (const highlight of content.about.highlights) {
        assert.ok(about.includes(highlight.value));
        assert.ok(about.includes(highlight.label));
      }
      assert.deepEqual(
        content.about.highlights.map((highlight) => highlight.icon),
        ["location", "experience", "rating"],
      );
      assert.ok(about.includes("+10"));
      assert.doesNotMatch(about, /<a\b/);
      assert.ok(
        about.indexOf('class="aboutHighlights"') < about.indexOf("<figure"),
      );
      assert.doesNotMatch(about.slice(about.indexOf("<figure")), /<a\b|<p\b/);
      const empty = render({
        ...content,
        about: { ...content.about, highlights: [] },
      });
      assert.doesNotMatch(empty, /class="aboutHighlights"/);
    }));

  test(`${locale}: the booking banner uses its own decorative photo and one appointment action`, () =>
    withPublicSiteLocale(locale, async () => {
      const content = await getLizTasconFixture();
      const html = render(content);
      const banner = html.slice(
        html.indexOf('aria-labelledby="closing-title"'),
        html.indexOf("</main>"),
      );
      assert.ok(banner.includes(`src="${content.closing.image.src}"`));
      assert.notEqual(content.closing.image.src, content.about.image.src);
      assert.ok(
        !content.gallery.images.some(
          (image) => image.src === content.closing.image.src,
        ),
      );
      assert.match(banner, /<img[^>]*alt=""[^>]*aria-hidden="true"/);
      assert.ok(banner.includes(`<em>${content.closing.emphasis}</em>`));
      assert.ok(banner.includes(content.closing.description));
      assert.equal([...banner.matchAll(/<a\b/g)].length, 1);
      assert.equal(
        content.closing.action.href,
        `https://wa.me/${content.business.telephone.slice(1)}`,
      );
      assert.ok(banner.includes(`href="${content.closing.action.href}"`));
      assert.doesNotMatch(banner, /class="categoryCard"|class="brandLogo"/);
    }));

  test(`${locale}: CTA destinations remain independent`, () =>
    withPublicSiteLocale(locale, async () => {
      const content = await getLizTasconFixture();
      for (const slot of [
        "navigation",
        "hero",
        "services",
        "closing",
        "footer",
      ]) {
        const action = { label: `Action ${slot}`, href: `/test-${slot}` };
        if (slot === "services") content.services.pageAction = action;
        else content[slot] = { ...content[slot], action };
      }
      const html = render(content);
      const regions = {
        navigation: html.slice(0, html.indexOf("</header>")),
        hero: html.slice(
          html.indexOf('id="site-title"'),
          html.indexOf('id="gallery"'),
        ),
        services: html.slice(
          html.indexOf('id="services"'),
          html.indexOf('aria-labelledby="closing-title"'),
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

  test(`${locale}: the catalogue renders names and optional prices without service photos or descriptions`, () =>
    withPublicSiteLocale(locale, async () => {
      const content = await getLizTasconFixture();
      const category = content.services.categories[0];
      const image = content.gallery.images[0];
      const services = {
        ...content.services,
        catalogAction: undefined,
        categories: [
          {
            ...category,
            items: [
              {
                id: "own-preview",
                name: "Own preview",
                description: "Description kept in data",
                price: "9 €",
                image,
              },
              {
                id: "category-preview",
                name: "Category preview",
                price: "12 €",
              },
            ],
          },
        ],
      };
      const html = renderPublicSite(
        createElement(NailoraServiceCatalog, { services }),
      );
      assert.ok(html.includes("Own preview"));
      assert.ok(html.includes("9 €"));
      assert.ok(html.includes("12 €"));
      assert.doesNotMatch(html, /Description kept in data/);
      assert.doesNotMatch(html, /<img\b|servicePreview/);
      const withoutImages = renderPublicSite(
        createElement(NailoraServiceCatalog, {
          services: {
            ...services,
            categories: [
              {
                ...category,
                image: undefined,
                items: [{ id: "plain", name: "Plain service" }],
              },
            ],
          },
        }),
      );
      assert.ok(withoutImages.includes("Plain service"));
      assert.doesNotMatch(withoutImages, /<img\b|class="servicePrice"/);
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

for (const locale of ["es", "en"]) {
  test(`${locale}: all landing regions participate in entrance coordination while SSR remains visible`, () =>
    withPublicSiteLocale(locale, async () => {
      const content = await getLizTasconFixture();
      const html = render(content);
      const count = (profile) =>
        [...html.matchAll(new RegExp(`data-entrance="${profile}"`, "g"))]
          .length;
      assert.equal(count("hero"), 1);
      assert.equal(count("section"), 4);
      assert.equal(count("heading"), 0);
      assert.equal(count("category"), 0);
      assert.equal(count("block"), 0);
      assert.equal(count("ornaments"), 0);
      assert.doesNotMatch(
        html.slice(html.indexOf("<footer")),
        /data-entrance=/,
      );
      const overview = html.slice(
        html.indexOf('id="services"'),
        html.indexOf('id="testimonials"'),
      );
      assert.equal([...overview.matchAll(/data-entrance=/g)].length, 1);
      const closing = html.slice(
        html.indexOf('aria-labelledby="closing-title"'),
        html.indexOf("</main>"),
      );
      assert.equal([...closing.matchAll(/data-entrance=/g)].length, 1);
      assert.match(closing, /class="closingPanel" data-entrance="section"/);
      assert.equal(
        [...html.matchAll(/data-entrance-part="image"/g)].length,
        content.gallery.images.length,
      );
      assert.equal(
        [...html.matchAll(/data-entrance-part="ornament"/g)].length,
        6,
      );
      assert.doesNotMatch(
        html,
        /data-entry-ready|data-entered|data-entry-immediate/,
      );
      for (const category of content.services.categories) {
        assert.ok(html.includes(renderPublicSite(category.name)));
        assert.ok(
          html.includes(
            `${content.services.pageAction.href}#catalog-${category.id}`,
          ),
        );
      }
      assert.doesNotMatch(
        html.slice(0, html.indexOf("</header>")),
        /data-entrance=/,
      );
      assert.match(html, /class="whatsappButtonContainer"/);
    }));
}
