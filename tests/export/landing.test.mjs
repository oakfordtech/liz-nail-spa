import assert from "node:assert/strict";
import { existsSync, globSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { servicePrices } from "../../lib/public-site/fixtures/liz-tascon-services.ts";

const root = new URL("../../", import.meta.url);
const configuredOrigin = process.env.SITE_URL?.trim();
const origin = configuredOrigin
  ? new URL(configuredOrigin).origin
  : process.env.VERCEL_ENV === "production"
    ? "https://liztascon.vinna.studio"
    : undefined;
const indexable = Boolean(origin) && process.env.VERCEL_ENV !== "preview";
const text = (html) =>
  html
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();

test("local SVGs used by inline styles and stylesheets are exported", () => {
  const out = new URL("out/", root);
  const icons = new Set();
  for (const file of globSync("**/*.{html,css}", { cwd: out })) {
    const source = readFileSync(new URL(file, out), "utf8").replaceAll(
      "&quot;",
      '"',
    );
    for (const [, path] of source.matchAll(
      /url\(["']?(\/[^"')]+\.svg)["']?\)/g,
    ))
      icons.add(path);
  }
  assert.ok(icons.has("/businesses/liz-tascon/logo-combinado.svg"));
  assert.ok(icons.has("/templates/nailora/decorations/heart.svg"));
  assert.ok(icons.has("/templates/nailora/decorations/manicura.svg"));
  for (const path of icons)
    assert.ok(existsSync(new URL(`out${path}`, root)), path);
});

for (const locale of ["es", "en"]) {
  test(`${locale}: the static export contains the public landing and its assets`, () => {
    const file = locale === "es" ? "out/index.html" : "out/en/index.html";
    assert.ok(existsSync(new URL(file, root)), "Run pnpm build first.");
    const html = readFileSync(new URL(file, root), "utf8");
    const { PublicSite: messages } = JSON.parse(
      readFileSync(
        new URL(`messages/${locale}/public-site.json`, root),
        "utf8",
      ),
    );
    assert.match(html, new RegExp(`<html[^>]*lang="${locale}"`));
    const heading = html.match(/<h1\b[^>]*>(.*?)<\/h1>/s)?.[1];
    assert.equal(
      text(heading),
      `${messages.hero.title} ${messages.hero.emphasis}`,
    );
    assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
    assert.equal([...html.matchAll(/<h4\b/g)].length, 0);
    assert.match(
      html,
      new RegExp(`href="${locale === "es" ? "/servicios/" : "/en/services/"}"`),
    );
    assert.ok(html.includes(messages.metadata.description));
    assert.doesNotMatch(
      html,
      /\/sign-in|\/site-preview|convex\.cloud|BrandingPreview/,
    );
    assert.match(html, /href="#services"/);
    assert.match(html, /href="https:\/\/maps\.app\.goo\.gl\//);
    assert.match(html, /"@type":"NailSalon"/);
    assert.match(html, /"opens":"09:30"/);
    assert.match(html, /"closes":"20:30"/);

    const ids = new Set(
      [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]),
    );
    for (const [, anchor] of html.matchAll(/href="#([^"]+)"/g))
      assert.ok(ids.has(anchor), `Missing anchor ${anchor}`);
    for (const [, src] of html.matchAll(/<img\b[^>]*src="([^"]+)"/g)) {
      assert.ok(src.startsWith("/businesses/liz-tascon/"), src);
      assert.ok(existsSync(new URL(`out${src}`, root)), src);
    }
    assert.doesNotMatch(html, /\/_next\/image\?/);
    assert.match(
      html,
      /<link rel="icon" href="\/favicon\.png"[^>]*type="image\/png"[^>]*sizes="192x192"/,
    );
    const svg = "/templates/nailora/decorations/liz-tascon-favicon.svg";
    assert.ok(html.includes(`rel="icon" href="${svg}" type="image/svg+xml"`));
    assert.ok(existsSync(new URL(`out${svg}`, root)));
    assert.ok(
      html.includes('rel="apple-touch-icon" href="/apple-touch-icon.png"'),
    );
    for (const [file, size] of [
      ["favicon.png", 192],
      ["apple-touch-icon.png", 180],
    ]) {
      const icon = readFileSync(new URL(`out/${file}`, root));
      assert.equal(icon.toString("hex", 0, 8), "89504e470d0a1a0a");
      assert.equal(icon.readUInt32BE(16), size);
      assert.equal(icon.readUInt32BE(20), size);
    }
    assert.match(
      html,
      indexable
        ? /name="robots" content="index, follow"/
        : /name="robots" content="noindex, follow"/,
    );

    if (origin) {
      const structuredData = [
        ...html.matchAll(
          /<script type="application\/ld\+json">(.*?)<\/script>/gs,
        ),
      ].map((match) => JSON.parse(match[1]));
      const website = structuredData.find(
        (data) => data["@type"] === "WebSite",
      );
      const business = structuredData.find(
        (data) => data["@type"] === "NailSalon",
      );
      assert.equal(website.name, "Liz Tascón Nail Spa");
      assert.equal(website.url, `${origin}/`);
      assert.equal(website.publisher["@id"], business["@id"]);
      assert.equal(business.url, `${origin}/`);
      assert.equal(
        business.logo.url,
        `${origin}/businesses/liz-tascon/logo.png`,
      );
      const logo = readFileSync(
        new URL(`out${new URL(business.logo.url).pathname}`, root),
      );
      assert.equal(logo.readUInt32BE(16), business.logo.width);
      assert.equal(logo.readUInt32BE(20), business.logo.height);
      const canonical = `${origin}${locale === "es" ? "/" : "/en/"}`;
      assert.ok(html.includes(`rel="canonical" href="${canonical}"`));
      assert.ok(html.includes(`hrefLang="es" href="${origin}/"`));
      assert.ok(html.includes(`hrefLang="en" href="${origin}/en/"`));
      assert.ok(html.includes(`hrefLang="x-default" href="${origin}/"`));
    } else {
      assert.doesNotMatch(html, /rel="canonical"|hrefLang=/);
    }
  });
}

test("the sitemap and crawler policy match the configured publication mode", () => {
  const sitemap = readFileSync(new URL("out/sitemap.xml", root), "utf8");
  const robots = readFileSync(new URL("out/robots.txt", root), "utf8");
  if (indexable) {
    assert.equal([...sitemap.matchAll(/<loc>/g)].length, 4);
    assert.ok(sitemap.includes(`<loc>${origin}/</loc>`));
    assert.ok(sitemap.includes(`<loc>${origin}/en/</loc>`));
    assert.ok(sitemap.includes(`<loc>${origin}/servicios/</loc>`));
    assert.ok(sitemap.includes(`<loc>${origin}/en/services/</loc>`));
    assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
  } else {
    assert.doesNotMatch(sitemap, /<loc>/);
    assert.doesNotMatch(robots, /Sitemap:/);
  }
});

for (const locale of ["es", "en"]) {
  test(`${locale}: the exported service page has all categories, prices and working destinations`, () => {
    const path = locale === "es" ? "/servicios/" : "/en/services/";
    const homePath = locale === "es" ? "/" : "/en/";
    const html = readFileSync(new URL(`out${path}index.html`, root), "utf8");
    const { PublicSite: messages } = JSON.parse(
      readFileSync(
        new URL(`messages/${locale}/public-site.json`, root),
        "utf8",
      ),
    );
    assert.match(html, new RegExp(`<html[^>]*lang="${locale}"`));
    assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
    assert.equal([...html.matchAll(/<h3\b/g)].length, 42);
    assert.equal(
      text(html.match(/<h1\b[^>]*>(.*?)<\/h1>/s)[1]),
      `${messages.services.catalogTitle} ${messages.services.catalogEmphasis}`,
    );
    assert.doesNotMatch(html, /categoryGallery|categoryPhotoCard/);
    assert.ok(html.includes(messages.services.metadata.title));
    assert.ok(html.includes(messages.services.metadata.description));
    const currency = new Intl.NumberFormat(locale, {
      style: "currency",
      currency: "EUR",
    });
    for (const [category, prices] of Object.entries(servicePrices)) {
      const group = html
        .split(`id="catalog-${category}"`)[1]
        ?.split("</section>")[0];
      assert.ok(group, category);
      const names = messages.services.categories[category].items;
      assert.deepEqual(Object.keys(names).sort(), Object.keys(prices).sort());
      const rows = [...group.matchAll(/<li\b[^>]*>(.*?)<\/li>/gs)];
      assert.deepEqual(
        rows.map(([, row]) => row.split("</h3>").map(text)),
        Object.entries(prices).map(([key, amount]) => {
          const price =
            amount === null
              ? messages.services.variablePrice
              : currency.format(amount);
          return [names[key], text(price)];
        }),
        category,
      );
    }
    assert.ok(html.includes(`href="${homePath}#services"`));
    const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
    for (const [, anchor] of html.matchAll(/href="#([^"]+)"/g))
      assert.ok(ids.has(anchor), anchor);
    for (const [, src] of html.matchAll(/<img\b[^>]*src="([^"]+)"/g))
      assert.ok(existsSync(new URL(`out${src}`, root)), src);
    if (origin) {
      assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`));
      assert.ok(html.includes(`hrefLang="es" href="${origin}/servicios/"`));
      assert.ok(html.includes(`hrefLang="en" href="${origin}/en/services/"`));
    }
    assert.match(
      html,
      indexable
        ? /name="robots" content="index, follow"/
        : /name="robots" content="noindex, follow"/,
    );
    assert.doesNotMatch(html, /\/site-preview|convex\.cloud|<details\b/);
  });
}
