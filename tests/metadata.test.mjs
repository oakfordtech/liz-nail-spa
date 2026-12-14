import assert from "node:assert/strict";
import { test } from "node:test";
import "./helpers/public-site-render.mjs";

const { getSiteMetadata, getSiteOrigin } = await import("../lib/seo.ts");
const { default: sitemap } = await import("../app/sitemap.ts");
const { default: robots } = await import("../app/robots.ts");

test("publication metadata uses the production origin and defaults to Spanish", () => {
  const previousOrigin = process.env.SITE_URL;
  const previousEnvironment = process.env.VERCEL_ENV;
  try {
    delete process.env.SITE_URL;
    delete process.env.VERCEL_ENV;
    assert.equal(getSiteOrigin(), undefined);
    assert.equal(getSiteMetadata("es").robots.index, false);
    assert.equal(getSiteMetadata("es").alternates, undefined);
    assert.deepEqual(sitemap(), []);
    assert.equal(robots().sitemap, undefined);

    process.env.VERCEL_ENV = "production";
    const origin = "https://liztascon.vinna.studio";
    assert.equal(getSiteOrigin(), origin);
    assert.equal(robots().sitemap, `${origin}/sitemap.xml`);
    const entries = sitemap();
    assert.equal(entries.length, 4);
    for (const [locale, page, path] of [
      ["es", "home", "/"],
      ["en", "home", "/en/"],
      ["es", "services", "/servicios/"],
      ["en", "services", "/en/services/"],
    ]) {
      const metadata = getSiteMetadata(locale, page);
      const entry = entries.find(({ url }) => url === origin + path);
      assert.ok(entry, path);
      assert.equal(metadata.robots.index, true);
      assert.equal(metadata.alternates.canonical, entry.url);
      assert.deepEqual(
        entry.alternates.languages,
        metadata.alternates.languages,
      );
    }

    process.env.SITE_URL = "https://liz-tascon.example/";
    for (const locale of ["es", "en"]) {
      const metadata = getSiteMetadata(locale);
      assert.equal(metadata.robots.index, true);
      assert.equal(
        metadata.alternates.canonical,
        `https://liz-tascon.example${locale === "es" ? "/" : "/en/"}`,
      );
      assert.deepEqual(metadata.alternates.languages, {
        es: "https://liz-tascon.example/",
        en: "https://liz-tascon.example/en/",
        "x-default": "https://liz-tascon.example/",
      });
      assert.equal(metadata.openGraph.url, metadata.alternates.canonical);
    }
    assert.equal(sitemap().length, 4);
    assert.equal(
      getSiteMetadata("es", "services").alternates.canonical,
      "https://liz-tascon.example/servicios/",
    );
    assert.equal(
      getSiteMetadata("en", "services").alternates.canonical,
      "https://liz-tascon.example/en/services/",
    );
    assert.deepEqual(getSiteMetadata("es", "services").alternates.languages, {
      es: "https://liz-tascon.example/servicios/",
      en: "https://liz-tascon.example/en/services/",
      "x-default": "https://liz-tascon.example/servicios/",
    });

    process.env.VERCEL_ENV = "preview";
    assert.equal(getSiteMetadata("es").robots.index, false);
    assert.deepEqual(sitemap(), []);
    assert.equal(robots().sitemap, undefined);
    delete process.env.SITE_URL;
    assert.equal(getSiteOrigin(), undefined);
    assert.deepEqual(sitemap(), []);

    for (const invalid of [
      "http://liz-tascon.example",
      "https://liz-tascon.example/path",
      "https://name:password@liz-tascon.example",
      "https://liz-tascon.example/?query=yes",
    ]) {
      process.env.SITE_URL = invalid;
      assert.throws(() => getSiteOrigin());
    }
  } finally {
    if (previousOrigin === undefined) delete process.env.SITE_URL;
    else process.env.SITE_URL = previousOrigin;
    if (previousEnvironment === undefined) delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV = previousEnvironment;
  }
});
