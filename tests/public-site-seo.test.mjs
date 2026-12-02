import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { withPublicSiteLocale } from "./helpers/public-site-render.mjs";

const { PublicSiteStructuredData } =
  await import("../components/public-site/structured-data.tsx");
const { getLizTasconFixture } =
  await import("../lib/public-site/fixtures/liz-tascon.ts");

const renderData = (data) =>
  renderToStaticMarkup(createElement(PublicSiteStructuredData, { data }));
const parseData = (html) =>
  JSON.parse(
    html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1],
  );

for (const locale of ["es", "en"]) {
  test(`${locale}: local business markup agrees with displayed business facts`, () =>
    withPublicSiteLocale(locale, async () => {
      const content = await getLizTasconFixture();
      const data = parseData(renderData(content.structuredData));

      assert.equal(data["@context"], "https://schema.org");
      assert.equal(data["@type"], "NailSalon");
      assert.equal(
        data.name,
        `${content.business.name} ${content.business.descriptor}`,
      );
      assert.equal(data.description, content.footer.description);
      assert.equal(data.address["@type"], "PostalAddress");
      assert.equal(data.address.addressCountry, "ES");
      assert.equal(
        content.business.address,
        `${data.address.streetAddress}, ${data.address.addressLocality}`,
      );
      const [hours] = data.openingHoursSpecification;
      assert.equal(hours.dayOfWeek.length, 7);
      assert.equal(hours.opens, "09:30");
      assert.equal(hours.closes, "20:30");
      assert.ok(content.business.openingHours.includes(hours.opens));
      assert.ok(content.business.openingHours.includes(hours.closes));
      assert.ok(content.closing.description.includes(hours.opens));
      assert.ok(content.closing.description.includes(hours.closes));
      assert.ok(
        content.footer.socialLinks.some(
          ({ href }) => href === `https://wa.me/${data.telephone.slice(1)}`,
        ),
      );
      for (const href of data.sameAs)
        assert.ok(
          content.footer.socialLinks.some((link) => link.href === href),
        );
      assert.equal(data.hasMap, content.business.mapHref);
      assert.equal(data.url, undefined);
      assert.equal(data.image, undefined);
      assert.equal(data.aggregateRating, undefined);
    }));
}

test("structured data cannot close its script element through content", () => {
  const data = {
    name: '</ScRiPt><script>alert("injection")</script><!--',
    description: 'Manicura <b> & "pedicura" · uñas',
  };
  const html = renderData(data);

  assert.equal([...html.matchAll(/<script\b/gi)].length, 1);
  assert.equal([...html.matchAll(/<\/script>/gi)].length, 1);
  assert.ok(html.includes("\\u003c"));
  assert.deepEqual(parseData(html), data);
});
