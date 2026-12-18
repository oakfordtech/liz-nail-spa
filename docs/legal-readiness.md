# Deferred legal readiness review

Reviewed on 2026-12-16. The user asked to retain these findings and resume later.
Legal pages and consent controls have not been implemented or published. These
are working findings, not a completed compliance assessment.

## Website context and observed evidence

- This is the static Liz Tascón Nail Spa landing and service menu, in Spanish and
  English. It links to WhatsApp for contact and reservations.
- Review of the application source and all four exported pages found no forms,
  account flow, checkout, integrated analytics, or embedded maps/social widgets.
- Images, fonts, and application scripts in the exported HTML are served from the
  same site. Google Fonts are downloaded at build time, not by visitors directly.
- WhatsApp, Google Maps, Google reviews, Instagram, TikTok, and Oakford are links.
  These links are not equivalent to embedded third-party tracking widgets.
- No legal notice, privacy notice, or cookie information was found in the pages
  or footer.
- An anonymous HTTP request to the public preview returned a `Set-Cookie` header
  for `__cf_bm`, scoped to `chatgpt.site`. The published HTML contained no external
  script/image resources, forms, or iframes in that response.
- Cloudflare documents `__cf_bm` as bot protection, expiring after 30 minutes of
  continuous inactivity. Do not claim that the preview uses no cookies.
- This was source/export inspection and an anonymous HTTP response check, not a
  complete browser audit. Additional runtime or conditional cookies remain to be
  checked. The official production domain and hosting require their own review.

Public preview: <https://liz-tascon-vista-previa.shadychalet.chatgpt.site>.
The official domain configured in the project is `liztascon.vinna.studio`.

## Recommendations to revisit

1. Add a permanently accessible legal notice identifying the actual business
   operator: legal name, tax identification number, address, email, and applicable
   registration or authorization details. The brand name alone is insufficient.
2. Add a privacy notice matching actual processing: WhatsApp inquiries and
   reservations, hosting/security processing, purposes, legal bases, retention,
   recipients/providers, applicable international transfers, rights, and the
   right to complain to the AEPD. Explain processing at the point of collection;
   publishing a generic page alone does not settle the salon's obligations.
3. Provide accurate cookie information, either separately or within privacy.
   Strictly necessary technical cookies can be exempt from the consent duty;
   the AEPD nevertheless recommends transparency. Confirm actual purposes and
   the complete inventory before making the final classification.
4. Do not add a consent banner automatically. If non-exempt cookies or similar
   technologies are introduced, block them until valid consent, offer equally
   visible accept/reject options, and allow preferences to be changed/withdrawn.
5. Match reservation conditions to actual practice: confirmation, deposits,
   cancellations, lateness, refunds, and complaints where applicable. A WhatsApp
   flow can still involve distance contracting and precontractual information.
   Do not invent a cancellation policy or assume a universal withdrawal rule.
6. Confirm that displayed consumer prices are final and include applicable taxes;
   disclose this accurately rather than inserting an unverified VAT statement.
7. Review Catalan-language requirements for fixed consumer information and
   contractual documents under Catalonia's Consumer Code. Do not assume that
   Spanish/English alone settles the applicable language obligations.

Recommended footer structure: legal notice, privacy, and cookie information.
The law does not impose a universal pack of three separately named pages.

## Information and checks needed before final drafting

- Actual operator: individual/self-employed person or company, legal name, tax
  identification, legal address, contact email, and applicable registration data.
- Final hosting provider, contractual roles/data processing terms, security logs,
  retention, subprocessors, and applicable international transfer safeguards.
- How WhatsApp conversations and reservations are handled, who accesses them,
  whether any other tools receive them, and real retention/deletion practices.
- Whether customer details are reused for marketing, with a separate assessment
  of the legal basis and opt-out/consent requirements for that purpose.
- Actual price/tax treatment and reservation/payment/cancellation practices.
- A fresh browser session audit of cookies, storage, and requests, including
  conditional behavior and the final production hostname.
- Recheck the law and actual site behavior when resuming; the findings above are
  dated and must not be treated as a guarantee of ongoing compliance.

## Official sources consulted

- [LSSI, Articles 10 and 22.2](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758):
  service-provider identity, price information, and cookie duties/exemptions.
- [GDPR, especially Articles 6 and 13](https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807):
  lawful processing and information to data subjects. The BOE publication was
  consulted because the EUR-Lex request returned an empty HTTP 202 response.
- [AEPD cookie guide](https://www.aepd.es/guias/guia-cookies.pdf), the May 2024
  edition served at that address when reviewed: technical exemptions,
  transparency, and equally visible acceptance/rejection.
- [Consumer protection law, Articles 60 and 97](https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555):
  total consumer prices and precontractual/distance-contract information.
- [Catalonia Consumer Code, Article 128-1](https://www.boe.es/buscar/act.php?id=BOE-A-2010-13115):
  consumer language rights; assess with its applicable interpretation.
- [Cloudflare cookie documentation, official source](https://github.com/cloudflare/cloudflare-docs/blob/production/src/content/docs/fundamentals/reference/policies-compliances/cloudflare-cookies.mdx):
  purpose and lifespan of `__cf_bm`.
