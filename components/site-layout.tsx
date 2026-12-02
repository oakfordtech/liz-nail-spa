import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { messages, type Locale } from "@/i18n/messages";
import "@/app/globals.css";

export function SiteLayout({
  children,
  locale,
}: {
  children: ReactNode;
  locale: Locale;
}) {
  setRequestLocale(locale);
  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider
          locale={locale}
          messages={messages[locale]}
          timeZone="Europe/Madrid"
        >
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
