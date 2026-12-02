import { AsyncLocalStorage } from "node:async_hooks";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createTranslator, NextIntlClientProvider } from "next-intl";
import ts from "typescript";

const root = new URL("../../", import.meta.url);
const localeContext = new AsyncLocalStorage();
const mocks = new Map(
  Object.entries({
    "server-only": "export {};",
    "next-intl/server": `export { getTranslations, getFormatter } from ${JSON.stringify(import.meta.url)};`,
    "next/font/google": `export const Instrument_Serif = () => ({variable: 'display-font'}); export const Plus_Jakarta_Sans = () => ({variable: 'body-font'});`,
    "next/image": `import {createElement} from 'react'; export default function Image({fill, preload, unoptimized, ...props}) { return createElement('img', props); }`,
  }).map(([name, source]) => [
    name,
    {
      url: new URL(
        `./boundaries/${encodeURIComponent(name)}.mjs`,
        import.meta.url,
      ).href,
      source,
    },
  ]),
);
const mockSources = new Map(
  [...mocks.values()].map(({ url, source }) => [url, source]),
);

// Keep the actual components and translations; replace framework boundaries only.
registerHooks({
  resolve(specifier, context, nextResolve) {
    const mock = mocks.get(specifier);
    if (mock) return { url: mock.url, shortCircuit: true };
    if (
      specifier.startsWith("@/") ||
      (specifier.startsWith(".") && context.parentURL?.startsWith(root.href))
    ) {
      const url = specifier.startsWith("@/")
        ? new URL(specifier.slice(2), root)
        : new URL(specifier, context.parentURL);
      if (!url.href.includes("/node_modules/")) {
        for (const suffix of ["", ".ts", ".tsx"]) {
          const candidate = new URL(url.href + suffix);
          if (existsSync(candidate))
            return { url: candidate.href, shortCircuit: true };
        }
      }
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (mockSources.has(url))
      return {
        format: "module",
        source: mockSources.get(url),
        shortCircuit: true,
      };
    if (url.startsWith(root.href) && !url.includes("/node_modules/")) {
      if (url.endsWith(".json"))
        return {
          format: "module",
          source: `export default ${JSON.stringify(JSON.parse(readFileSync(fileURLToPath(url), "utf8")))};`,
          shortCircuit: true,
        };
      if (url.endsWith(".module.css"))
        return {
          format: "module",
          source: "export default new Proxy({}, {get: (_, key) => key});",
          shortCircuit: true,
        };
      if (/\.tsx?$/.test(url))
        return {
          format: "module",
          source: ts.transpileModule(readFileSync(fileURLToPath(url), "utf8"), {
            fileName: fileURLToPath(url),
            compilerOptions: {
              jsx: ts.JsxEmit.ReactJSX,
              module: ts.ModuleKind.ESNext,
              target: ts.ScriptTarget.ESNext,
            },
          }).outputText,
          shortCircuit: true,
        };
    }
    return nextLoad(url, context);
  },
});

export function getTranslations(namespace) {
  return createTranslator({
    ...localeContext.getStore(),
    namespace,
    onError(error) {
      throw error;
    },
  });
}

export function getFormatter() {
  const { locale } = localeContext.getStore();
  return {
    number: (value, options) =>
      new Intl.NumberFormat(locale, options).format(value),
  };
}

export function withPublicSiteLocale(locale, callback) {
  const messages = Object.assign(
    {},
    ...["public-site", "public-site-gallery", "public-site-platform"].map(
      (name) =>
        JSON.parse(
          readFileSync(
            new URL(`messages/${locale}/${name}.json`, root),
            "utf8",
          ),
        ),
    ),
  );
  return localeContext.run({ locale, messages }, callback);
}

export function renderPublicSite(element) {
  return renderToStaticMarkup(
    createElement(
      NextIntlClientProvider,
      {
        ...localeContext.getStore(),
        timeZone: "UTC",
        onError(error) {
          throw error;
        },
      },
      element,
    ),
  );
}
