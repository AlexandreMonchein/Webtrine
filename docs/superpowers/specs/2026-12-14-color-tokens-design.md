# Color tokens (60-30-10) — Design

Spec 1 of 2 of the design-system redesign. Spec 2 (organizing components and per-customer variants) starts after this one ships.

## Problem

Each customer sets 15 color tokens in `apps/webtrine/config/customer/{customer}/style.config.json`: `primary` to `quinary`, `utility-1..4`, `hover`, `background-1..3` and `foreground-1..2`. The names describe a position, not a job, so the same token plays a different role per customer. For example, `quinary` is cream for chillpaws, white for dipaolo and a placeholder purple for webtrine. `background-*` and `foreground-*` were meant for a dark mode that never shipped and now patch gaps. `background-3` exists for a single table body (`multiDataTable.module.css:73`). Choosing colors for a new customer has no rule to follow.

## Goal

Each customer chooses 3 colors following a 60-30-10 split, plus an optional fourth. Every token has one documented job. **Every customer's static render stays pixel-identical**, except for the changes listed in [Approved render changes](#approved-render-changes).

## Tokens

All tokens keep the `--theme-color-` prefix (for example `--theme-color-surface`), so grep and the simulator's Theme tab keep working.

| Kind | Tokens | Where they are set |
|---|---|---|
| Set per customer | `surface` (the 60: page and section backgrounds), `brand` (the 30: navbar, footer, full-width sections), `accent` (the 10: CTAs, links, section titles, highlighted icons) | `style.config.json` |
| Optional, per customer | `surface-alt`: the second section background. Defaults to `white` | `style.config.json` |
| Status, per customer (unchanged) | `utility-1` error, `utility-2` success, `utility-3` warning, `utility-4` info | `style.config.json` |
| Shared and fixed | `white` `#ffffff`, `black` `#000000` | `globalStyle.css` |
| Derived, never configured | `hover-fill`: surface-alt if the customer set one, otherwise surface. `on-accent`: black or white, whichever reads better on the accent | `globalStyle.css` |

Removed: `primary`, `secondary`, `tertiary`, `quaternary`, `quinary`, `hover`, `background-1`, `background-2`, `background-3`, `foreground-1`, `foreground-2`. Dark mode is out of scope; it would be its own project.

### Values per customer

| Customer | surface | brand | accent | surface-alt |
|---|---|---|---|---|
| chillpaws | `#F4E1C9` | `#562F0C` | `#8C4820` | `#F2D9BB` |
| dipaolo | `#E8EEF1` | `#505757` | `#FF9D00` | not set (white) |
| webtrine | `#E8EEF1` | `#1E3D58` | `#f5a320` | not set (white) |
| showcase | `#E8EEF1` | `#1E3D58` | `#f5a320` | not set (white) |
| apt235 | `#ffffff` | `#e7e7e7` | `#000000` | `#e7e7e7` |

These come from the current values: `secondary` becomes brand, `quaternary` becomes accent, `background-1` becomes surface and `background-2` becomes surface-alt. apt235 is the exception: its accent becomes `#000000` (it was `#666666`), so its section titles and footer stay black.

The `-comment` keys in the showcase and webtrine configs are rewritten to describe the new roles.

## Where the tokens live

Today every config key is injected onto `<html>` as `--{key}-override`, by `apps/webtrine/src/App.tsx:108-116` and `apps/webtrine/.storybook/preview.tsx:36-43`. Each `apps/webtrine/src/theme/customer/{customer}/variables.css` then maps `--theme-color-x: var(--theme-color-x-override, fallback)`. Every config defines every token, so those fallbacks are never used.

After the change:

- **The injection code stays unchanged.**
- **One color block goes into `apps/webtrine/src/theme/customer/default/globalStyle.css`**, inside the existing shared tokens `:root`:

  ```css
  --theme-color-white: #ffffff;
  --theme-color-black: #000000;
  --theme-color-surface: var(--theme-color-surface-override);
  --theme-color-surface-alt: var(--theme-color-surface-alt-override, var(--theme-color-white));
  --theme-color-brand: var(--theme-color-brand-override);
  --theme-color-accent: var(--theme-color-accent-override);
  --theme-color-utility-1: var(--theme-color-utility-1-override, #dc2626);
  --theme-color-utility-2: var(--theme-color-utility-2-override, #16a34a);
  --theme-color-utility-3: var(--theme-color-utility-3-override, #ea580c);
  --theme-color-utility-4: var(--theme-color-utility-4-override, #2563eb);
  --theme-color-hover-fill: var(--theme-color-surface-alt-override, var(--theme-color-surface));
  --theme-color-on-accent: oklch(from var(--theme-color-accent) round(1.21 - l) 0 0);
  ```

- **The 5 `variables.css` files get deleted**, because they contain only colors. Their dynamic imports go too: `App.tsx:97` and `.storybook/preview.tsx:31`.
- **`on-accent` uses CSS relative color syntax.** An accent whose OKLCH lightness is above 0.71 gets black text; any other accent gets white.

## Usage rules

These go into `apps/webtrine/DESIGN.md` and `apps/webtrine/.impeccable/design.json`.

### Roles

- **`surface`:** page and section backgrounds.
- **`surface-alt`:** alternating sections, the page container, and light blocks on a section.
- **`brand`:** navbar, footer, and full-width brand sections.
- **`accent`:** CTAs, links, section titles, and icons that should stand out.
- **`white` and `black`:** text and cards.
- **`utility-*`:** status messages only: errors, success, warnings, info. Never interactive elements. One exception: rating stars keep `utility-3`.
- **Shades without a token:** derive them inside the component with `color-mix()`. Never add a new token for one.

### `alternateBackground`

In `apps/webtrine/src/design-system/components/multiDescriptions/multiDescriptions.module.css`:

- `.container` uses `surface-alt` (line 5).
- Odd sections use `surface-alt` (lines 21-23 and 31-34).
- Even sections use `surface` (lines 17-19 and 26-29).

### Hover and focus

Hover and focus states may change; they are not covered by the pixel-identical rule.

| Element | Hover |
|---|---|
| Accent-filled button | Background `color-mix(in oklch, var(--theme-color-accent) 85%, var(--theme-color-on-accent))`. That darkens a light accent and lightens a dark one, so apt235's black button still shows a hover. Text is `on-accent`, computed from the base accent, so it doesn't flip on hover |
| Link inside text (`description .text a`) | At rest, the text and a 1px underline use `color-mix(in oklch, var(--theme-color-accent) 80%, var(--theme-color-black))`. On hover, the underline grows into a full fill in `accent` (100%), with `on-accent` text |
| Gallery description link (`gallery .galleryDescription a`) | Keeps `accent` text and underline at rest. The hover text becomes `on-accent` |
| Brand-filled button (`actionCardsList .actionCardButton`, `callToAction .primary`) | Background `hover-fill`; text `black` |
| Link on a brand background: navbar links, submenu, sidebar (`classicNavbar.module.css:85-89, 135-139, 270-273`), footer links (`bigLogosFooter`) | Text color unchanged; a 2px underline in `accent`. Submenu link text becomes `white`, because the submenu background becomes `brand` (see the bug fixes) |
| Light element: FAQ tabs and accordion headers, contact options, cards, table rows, the back-to-top button | Background `hover-fill`; text `black` |
| Focus | The global focus style in `globalStyle.css`. Component-level focus outlines in `utility-4` or `foreground-2` are removed |

## Old token to new token

Every use maps to the new token that resolves to the same hex for every customer that renders it. The table lists the general rule and every exception.

| Old | New | Exceptions |
|---|---|---|
| `primary` | `white` | – |
| `tertiary` | `black` | – |
| `secondary` | `brand` | `doubleImageDescription.module.css:80` (a light text block, rendered only by apt235) becomes `surface-alt`. Same hex |
| `quaternary` | `accent` | Muted grey text for apt235 becomes `color-mix(in srgb, var(--theme-color-black) 60%, transparent)`, exactly `#666666` on white: `tattooContact.module.css:276` (placeholder) and `clearGlassNavbar.module.css:215,220` (open-menu hover and active link). `artistDescription .button` and `callToAction .secondary` become accent buttons |
| `quinary` | hover rules (it is used only in hover rules) | `callToAction.module.css:35` (`.primary`, never rendered) becomes `brand` with `white` text |
| `hover` | hover rules | Used as a static color, it becomes `accent` (the same hex for every customer that renders it): `allInOne.module.css:22`, `leafletMap.module.css:11,57`, `numberedList.module.css:19`, `display.module.css:16`, `testimonialQuote.module.css:202`. `testimonialQuote.module.css:177` (stars) becomes `utility-3`. `bigLogosFooter.module.css:209` becomes `surface-alt` (same hex for chillpaws, the only customer rendering it) |
| `background-1` | `surface` | In hover and focus rules it becomes `hover-fill`. Used as a text color on a filled button (`tattooContact.module.css:447`) it becomes `white` |
| `background-2` | `surface-alt` | `classicButton.module.css:26` becomes `white` |
| `background-3` | `white` | – |
| `foreground-1` | `accent` | – |
| `foreground-2` | `black` | `imageList.module.css:160` (focus) moves to the global focus style |
| `utility-4` on interactive elements: `allInOne.module.css:71,86`, `description .buttonLink`, `modernNavbar`, `multiplePrices`, `testimonialQuote`, `testimonial.module.css:88,112,216,220`, `example.module.css:38` | `accent`, with `on-accent` text on fills | `description .text a` follows the inline-link rule. The focus outlines (`dataTable.module.css:73,105,112,169,176`, `testimonial.module.css:225`, `testimonialQuote.module.css:211`, `modernNavbar.module.css`) move to the global focus style. `utility-3` keeps the rating stars (`testimonial.module.css:157`) |

The one inline style, `classicFooter.component.tsx:79` (`foreground-1`), becomes `accent`.

## Approved render changes

Only these differences may appear in the screenshot comparison. Everything else must be pixel-identical.

| Customer | What changes |
|---|---|
| apt235 | The "Leave us a review" button and the Instagram handles on the Artists page go from `#666666` to black |
| chillpaws | Price-table rows on `/tarifs` go from `#fff4e6` to white. The active testimonial dot on the home page goes from blue to accent brown |
| dipaolo | The `display` icon goes from `orange` (`#FFA500`) to accent `#FF9D00`. The contact form button text goes from white to black |
| webtrine | The `allInOne` price text and button go from blue to gold, with black button text. The contact form button text goes from white to black. Links inside text (`/presentation`, `/accessibilite`) go from blue to `#b67815` (accent at 80%) |
| showcase | Same as webtrine. Also: every title that used `foreground-1` (`description .sectionTitle`, `imageList .title`, `dataTable .tableTitle`) and the footer site reference go from black to gold, and the "Aller au formulaire de contact" button text goes from navy to black |

Everyone's hover and focus states change according to the hover rules.

## Icons

Icons in `apps/webtrine/src/assets/icons/` take a `color` prop. Today `"full"` means the network's own colors, and any other string goes straight into the SVG `fill`.

After the change:

- **`color` also accepts role names:** `white`, `black`, `surface`, `brand` and `accent`. Each resolves to its theme token.
- **`"full"` and raw CSS colors keep working**, so no existing icon changes.
- **`display.component.tsx:22` changes from `"orange"` to `"accent"`.**
- **One story** shows an icon in each mode.

## Bugs fixed during the rename

All three show up only after an interaction, so the static render doesn't move.

- **`classicNavbar.module.css:107`** uses `--color-secondary`, which is defined nowhere, so the submenu background is transparent. It becomes `brand`, and the submenu link text becomes `white` so it stays readable. No customer config uses submenus today.
- **`tattooContact.module.css:287,325,359,387`** use `rgba(var(--theme-color-primary), …)`. A hex value inside `rgba()` is invalid CSS, so these focus shadows never applied. They get deleted: the global focus style already covers focus.
- **`tattooContact.module.css:570`** (`.errorItem`) has the same bug. It becomes `color-mix(in srgb, var(--theme-color-utility-1) 10%, transparent)`.

## Files touched

- **CSS modules under `apps/webtrine/src/design-system/`:** 334 token occurrences, 243 static and 91 in states. Plus the inline style in `classicFooter.component.tsx:79`.
- **Theme files:**
  - `apps/webtrine/src/theme/customer/default/globalStyle.css`: the new color block.
  - The 5 `apps/webtrine/src/theme/customer/*/variables.css`: deleted.
  - `apps/webtrine/src/App.tsx` and `apps/webtrine/.storybook/preview.tsx`: the import removed.
- **Customer configs:** the 5 `apps/webtrine/config/customer/*/style.config.json`.
- **Icons:** the icon components that take `color`, and the role-name resolution.
- **Stories:** `tokens/tokens.stories.tsx` hardcodes the old names (lines 40-101), plus a new icon-color story.
- **Simulator:** `apps/simulator/src/components/ThemeTab.tsx` lists config keys on its own and needs no logic change. Its fixture `apps/simulator/tests/files.test.ts:37` needs the new names.
- **Docs:** `apps/webtrine/DESIGN.md`, `apps/webtrine/.impeccable/design.json`, `docs/NEW_CUSTOMER.md`, and the `*.docs.md` files that mention old tokens.
- **Tests:** `apps/webtrine/tests/e2e/visual.spec.ts` gets the env override described in [Verification](#verification).

## Verification

1. **Baseline, before any CSS or config change.** On the commit before the refactor, run `pnpm test:e2e:all:update`. The suite screenshots every route of every customer config, at 4 viewports (1920, 1280, 1024 and 430 px wide), full page. Snapshots are git-ignored, so this has to happen locally first.
2. **Strict comparison.**
   - The suite allows `maxDiffPixels: 3000` per page (`visual.spec.ts`, around line 307). Several approved changes are smaller than that, such as the Instagram handles and button text, and so would a small regression be.
   - Add `maxDiffPixels: Number(process.env.VISUAL_MAX_DIFF_PIXELS ?? 3000)`, then run `VISUAL_MAX_DIFF_PIXELS=0 pnpm test:e2e:all`.
   - Each difference is either in [Approved render changes](#approved-render-changes) or gets fixed.
   - The apt235 Artists carousel autoplays. Differences from it are checked by eye in the report.
3. **No old names left.** This grep returns nothing in `apps/` and `docs/`, apart from this spec: `rg -n 'theme-color-(primary|secondary|tertiary|quaternary|quinary|hover|background-[0-9]|foreground-[0-9])([^-a-z0-9]|$)'`.
4. **Checks pass:** `pnpm typecheck`, `pnpm test`, `pnpm lint`, `pnpm build:storybook`, and the simulator's tests.

## Out of scope (follow-ups)

- **Hardcoded hex colors in component CSS.** Each needs its own visual decision:
  - `tokens/tokens.stories.module.css` (23)
  - `components/testimonial/testimonial.module.css` (15)
  - `navbars/modernNavbar.module.css` (9)
  - `components/testimonial/testimonialQuote.module.css` (9)
  - `components/contact/tattooContact.module.css` (6)
  - `error/src/pageNotFound.module.css` (4)
  - `components/list/numberedList.module.css` (3)
  - `components/banner/banner.module.css` (2)
  - `components/prices/allInOne.module.css` (1)
  - `components/gallery/card.module.css` (1)
  - `components/description/artistDescription.module.css` (1)

  The neutral `rgba(0, 0, 0, x)` shadows are not theme colors and stay as they are.
- **Low contrast of accent section titles on light surfaces**, for example gold `#f5a320` on `#E8EEF1`. This exists today and is unchanged here.
- **A stale `surface-alt` in the simulator.** If a customer's `surface-alt` is deleted in the simulator while the app is running, the old override stays on `<html>` until a reload. The injection only sets keys; it never removes them.
- **Browser support for `on-accent`.** Relative color syntax and `round()` need a 2024+ browser (Chrome 125, Safari 18, Firefox 128). Older browsers get no `on-accent` color, so the text inherits.
- **Storybook's default customer** is `webtrine` (`customer.utils.js:6`), while AGENTS.md says `showcase`.
- **Spec 2:** organizing design-system components and per-customer variants.
