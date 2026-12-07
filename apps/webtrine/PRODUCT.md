# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: small local businesses that buy a showcase website from Webtrine (examples on hand: a pet sitter, a dental prosthesis lab, a tattoo parlor). They judge Webtrine by the sites it ships: whether their site looks like their own brand, works on every screen, and brings them contacts.

Other audiences present in the repository, not ranked: the visitors of each customer site (pet owners, dental professionals, tattoo clients), and the operator who builds and maintains the sites with the design system, Storybook and the local simulator.

## Product Purpose

Webtrine designs, builds, hosts and maintains showcase websites for small businesses. Sites are composed from in-house templates that are customized to each customer's brand; when no template fits, a custom one is created with the customer. Success means a customer gets a site that represents their business, is accessible and fast on any device, and stays maintained after launch.

## Positioning

- One developer works directly with each customer, from the first conversation to launch, with feedback after every step.
- Sites are built from a growing library of reusable templates, so delivery is fast without the site looking generic: each customer keeps their own identity (theme, assets, copy).
- Accessibility is designed into the templates rather than added per site.
- Hosting, domain names, DNS and SSL certificates are handled by Webtrine on OVH VPS infrastructure.

Pricing is deliberately not recorded here; it may change.

## Operating Context

- Creation process, as stated on the Webtrine site: first exchange to understand the business; choice between existing templates or new/modified ones; quote; the customer supplies content (texts, images, desired structure); a first mockup adjusted with the customer, with live modifications possible; iterative feedback; then SEO, security hardening and launch.
- Webtrine is run alongside the founder's main job.
- Customer changes are made by editing per-customer configuration (`config/customer/{customer}/`, `lang/customer/{customer}/`, `style.config.json`), directly or through the local simulator (`apps/simulator`, never deployed), and reviewed through the git diff.
- Sites are primarily in French; some customers also have English.

## Capabilities and Constraints

- One codebase serves every customer (multi-tenant). Each page is composed from JSON configuration that selects template types (navbars, footers, banner, cards, description, contact, gallery, prices, legals, testimonials, maps, and others).
- Each customer has its own theme tokens, translations, assets and build output; a template must work for every customer's brand, not just one.
- Contact flows use EmailJS; scheduling uses Calendly; maps use Leaflet.
- Visual regression tests run per customer (Playwright); the design system is documented in Storybook.
- Terminology: a "customer" (`VITE_CUSTOMER`) is a business whose site Webtrine runs; "showcase" is the demo customer; "webtrine" is Webtrine's own marketing site.

## Brand Commitments

- Name: Webtrine. Logo assets live under `public/assets/webtrine/icons/` (`webtrine_logo_2_*`).
- Voice on Webtrine's own site: first person from the founder, warm and transparent. It states limits openly; for example, it says a website does not guarantee a first-page Google ranking.
- Each customer's brand belongs to that customer. Templates carry the customer's identity, never Webtrine's.
- The Luciole typeface, designed for visually impaired readers, is recommended to customers.

## Evidence on Hand

- Live customer configurations and assets: Chill Paws (pet sitting, Lyon and Saint-Étienne), Labo DiPaolo (dental prosthesis lab, Saint-Étienne), APT.235 (tattoo parlor), under `config/customer/` and `public/assets/`.
- Webtrine's own site copy (offer, creation process, hosting, accessibility pages) in `config/customer/webtrine/`.
- The showcase demo site in `config/customer/showcase/`.
- No case studies, metrics, press or written testimonials are on hand; testimonial cards load external reviews at runtime. Future work must not invent customers, quotes, results or conformance claims.

## Product Principles

1. Shared code, never a shared look: a pet sitter, a dental lab and a tattoo parlor run the same templates and must each look like themselves.
2. Accessibility lives in the templates: every component is built to be usable with keyboard, screen readers and low vision, so every customer site inherits it.
3. Promise only what is delivered: no claims about rankings, results or conformance the product cannot back.
4. Configuration before code: a new site or page should be composable from configuration; a new component should serve more than one customer.
5. Changes stay demonstrable: work should be visible to the customer quickly (Storybook, simulator, live adjustments) so feedback loops stay short.

## Accessibility & Inclusion

Best effort, with no formal conformance level promised. WCAG and RGAA are the reference guidelines. Webtrine's site states that sites are built for screen-reader compatibility (NVDA, JAWS, VoiceOver), keyboard navigation, sufficient color contrast, clear form labels and error messages, and focus management, and that sites are checked with tools such as Pa11y, Axe and Wave.
