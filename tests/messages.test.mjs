import assert from "node:assert/strict";
import { test } from "node:test";
import "./helpers/public-site-render.mjs";

const { messages } = await import("../i18n/messages.ts");

function keys(messages) {
  return Object.entries(messages).flatMap(([key, value]) =>
    typeof value === "string"
      ? [key]
      : keys(value).map((child) => `${key}.${child}`),
  );
}

test("Spanish and English have the same translation keys", () => {
  assert.deepEqual(keys(messages.en).sort(), keys(messages.es).sort());
});
