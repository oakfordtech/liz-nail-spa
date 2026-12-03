import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const root = new URL("../../", import.meta.url);
const origin = process.env.SITE_URL
  ? new URL(process.env.SITE_URL).origin
  : undefined;
const indexable = Boolean(origin) && process.env.VERCEL_ENV !== "preview";
const text = (html) =>
  html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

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
    assert.equal([...html.matchAll(/<h4\b/g)].length, 12);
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
    const icon = readFileSync(new URL("out/favicon.png", root));
    assert.equal(icon.toString("hex", 0, 8), "89504e470d0a1a0a");
    assert.equal(icon.readUInt32BE(16), 192);
    assert.equal(icon.readUInt32BE(20), 192);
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
    assert.ok(sitemap.includes(`<loc>${origin}/</loc>`));
    assert.ok(sitemap.includes(`<loc>${origin}/en/</loc>`));
    assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
  } else {
    assert.doesNotMatch(sitemap, /<loc>/);
    assert.doesNotMatch(robots, /Sitemap:/);
  }
});
