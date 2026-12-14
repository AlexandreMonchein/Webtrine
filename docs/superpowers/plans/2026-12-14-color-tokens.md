# Color Tokens (60-30-10) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the 15 positional color tokens with `surface` / `brand` / `accent` (+ optional `surface-alt`), keeping every customer's static render pixel-identical except for the approved changes.

**Architecture:** New tokens are added next to the old ones first. Then the components move over in small rename steps, each checked with a strict screenshot comparison against a baseline taken before any change. Finally the old tokens and the per-customer `variables.css` files are deleted. Spec: `docs/superpowers/specs/2026-12-14-color-tokens-design.md`.

**Tech Stack:** CSS Modules with native nesting, CSS custom properties, `color-mix()` and relative color syntax (`oklch(from …)`), React 19, Vitest, Playwright visual snapshots, Storybook 10.

---

## Before you start

- **Working directory:** run every command from the repo root unless a step says `cd apps/webtrine`.
- **Approved render changes:** the spec's [Approved render changes](../specs/2026-12-14-color-tokens-design.md#approved-render-changes) section is the only list of differences allowed in a screenshot comparison. Each task below says which of them it introduces.
- **Strict screenshot run for one customer:** `VISUAL_MAX_DIFF_PIXELS=0 pnpm test:e2e:<customer>`, where `<customer>` is one of `apt235`, `chillpaws`, `dipaolo`, `showcase`, `webtrine`. Each run overwrites `apps/webtrine/playwright-report/`, so review a customer's report right after its run:
  ```bash
  cd apps/webtrine && npx playwright show-report
  ```
  In the report, every failed "visual snapshots" test shows the expected image, the actual image and the diff. A difference is acceptable only when it is in the task's expected list or in `.superpowers/color-tokens-noise.txt` (written in Task 2).
- **After any dev-server or e2e run, free port 3000.** The dev server uses `strictPort`, so a leftover process makes the next run fail:
  ```bash
  lsof -tiTCP:3000 -sTCP:LISTEN | xargs kill 2>/dev/null; true
  ```
- **Commits:** one commit per task, Conventional Commits format, ending with the `Co-Authored-By` trailer the session uses. Never commit while a subagent is still editing files: a commit from the main session also sweeps up a subagent's staged changes.
- **`.impeccable/` at the repo root is untracked and must stay out of every commit.** Stage files by path, never with `git add -A`.

---

### Task 1: Strict screenshot mode

**Files:**
- Modify: `apps/webtrine/tests/e2e/visual.spec.ts:307`

- [ ] **Step 1: Make the tolerance configurable**

In `apps/webtrine/tests/e2e/visual.spec.ts`, replace this line:

```ts
                maxDiffPixels: 3000, // Strict validation (detects real visual regressions)
```

with:

```ts
                // VISUAL_MAX_DIFF_PIXELS=0 for refactors that must stay pixel-identical
                maxDiffPixels: Number(process.env.VISUAL_MAX_DIFF_PIXELS ?? 3000),
                // Strict runs also drop the per-pixel color tolerance (default 0.2),
                // otherwise small color shifts pass unnoticed
                threshold: process.env.VISUAL_MAX_DIFF_PIXELS ? 0 : 0.2,
```

- [ ] **Step 2: Check that Playwright still parses the spec**

Run: `cd apps/webtrine && npx playwright test --list | tail -1`
Expected: a line like `Total: 40 tests in 2 files`, with no error.

- [ ] **Step 3: Commit**

```bash
git add apps/webtrine/tests/e2e/visual.spec.ts
git commit -m "test(e2e): allow a strict screenshot tolerance via VISUAL_MAX_DIFF_PIXELS"
```

---

### Task 2: Baseline screenshots and noise list

No commit: snapshots are git-ignored (`apps/*/tests/e2e/visual.spec.ts-snapshots/`). This task must run before any CSS or config change.

- [ ] **Step 1: Make sure no CSS or config change is pending**

Run: `git status --short`
Expected: only `?? .impeccable/` (or nothing).

- [ ] **Step 2: Record the current stylelint output**

Run: `npx stylelint "apps/webtrine/src/**/*.css" > .superpowers/stylelint-before.txt 2>&1; tail -3 .superpowers/stylelint-before.txt`
Expected: whatever the repo reports today. Task 13 compares against this file.

- [ ] **Step 3: Capture the baseline for all 5 customers**

Run: `pnpm test:e2e:all:update`
Expected: every test passes, and `apps/webtrine/tests/e2e/visual.spec.ts-snapshots/` is refreshed (about 190 PNG files). Then free port 3000.

- [ ] **Step 4: Prove that strict mode catches a 1-step color change**

Temporarily change chillpaws' navbar color by one step, run strict, then restore:

```bash
perl -pi -e 's/"theme-color-secondary": "#562F0C"/"theme-color-secondary": "#562F0D"/' apps/webtrine/config/customer/chillpaws/style.config.json
VISUAL_MAX_DIFF_PIXELS=0 pnpm test:e2e:chillpaws; echo "exit=$?"
git checkout -- apps/webtrine/config/customer/chillpaws/style.config.json
git status --short
```

Expected: the visual snapshot test fails on every chillpaws page (the navbar is `secondary`), `exit=1`, and the last command shows only `?? .impeccable/`. If the run passes instead, stop: strict mode is not strict, and every later comparison would be meaningless. Free port 3000.

- [ ] **Step 5: Find pages that differ with no code change**

Run each customer in strict mode and open its report (see "Before you start"):

```bash
VISUAL_MAX_DIFF_PIXELS=0 pnpm test:e2e:apt235
VISUAL_MAX_DIFF_PIXELS=0 pnpm test:e2e:chillpaws
VISUAL_MAX_DIFF_PIXELS=0 pnpm test:e2e:dipaolo
VISUAL_MAX_DIFF_PIXELS=0 pnpm test:e2e:showcase
VISUAL_MAX_DIFF_PIXELS=0 pnpm test:e2e:webtrine
```

Write every screenshot that failed into `.superpowers/color-tokens-noise.txt`, one file name per line (for example `apt235-artistes-FullHD.png`), plus a few words on what moved (for example "artist carousel autoplay"). The `.superpowers/` folder is git-ignored. Expected: few or no lines; the apt235 Artists carousel is the likely one. Free port 3000.

---

### Task 3: Add the new tokens next to the old ones

Nothing reads the new tokens yet, so no render changes.

**Files:**
- Modify: `apps/webtrine/src/theme/customer/default/globalStyle.css:17-21`
- Modify: `apps/webtrine/config/customer/{apt235,chillpaws,dipaolo,showcase,webtrine}/style.config.json`

- [ ] **Step 1: Add the color block to the shared `:root`**

In `apps/webtrine/src/theme/customer/default/globalStyle.css`, replace:

```css
  /* Layers */
  --z-index-navbars: 1000;
  --z-index-text: 100;
  --z-index-backgrounds: 1;
}
```

with:

```css
  /* Layers */
  --z-index-navbars: 1000;
  --z-index-text: 100;
  --z-index-backgrounds: 1;

  /* Colors: 60-30-10 roles. Per-customer values come from style.config.json,
     injected on <html> as --{key}-override (App.tsx, .storybook/preview.tsx). */
  --theme-color-white: #ffffff;
  --theme-color-black: #000000;
  --theme-color-surface: var(--theme-color-surface-override);
  --theme-color-surface-alt: var(
    --theme-color-surface-alt-override,
    var(--theme-color-white)
  );
  --theme-color-brand: var(--theme-color-brand-override);
  --theme-color-accent: var(--theme-color-accent-override);
  --theme-color-utility-1: var(--theme-color-utility-1-override, #dc2626);
  --theme-color-utility-2: var(--theme-color-utility-2-override, #16a34a);
  --theme-color-utility-3: var(--theme-color-utility-3-override, #ea580c);
  --theme-color-utility-4: var(--theme-color-utility-4-override, #2563eb);

  /* Derived, never configured */
  --theme-color-hover-fill: var(
    --theme-color-surface-alt-override,
    var(--theme-color-surface)
  );
  /* Black text on light accents, white on dark ones */
  --theme-color-on-accent: oklch(from var(--theme-color-accent) round(1.21 - l) 0 0);
}
```

While the old `variables.css` files still exist, they also define `--theme-color-utility-*` on `:root`. Customer stylesheets load after `globalStyle.css`, so their definitions win until Task 11 deletes them. Both resolve to the same config value, so nothing changes.

- [ ] **Step 2: Add the new keys to each customer config, keeping the old ones**

Run:

```bash
python3 - <<'EOF'
import json
NEW = {
    "apt235":    {"theme-color-surface": "#ffffff", "theme-color-surface-alt": "#e7e7e7", "theme-color-brand": "#e7e7e7", "theme-color-accent": "#000000"},
    "chillpaws": {"theme-color-surface": "#F4E1C9", "theme-color-surface-alt": "#F2D9BB", "theme-color-brand": "#562F0C", "theme-color-accent": "#8C4820"},
    "dipaolo":   {"theme-color-surface": "#E8EEF1", "theme-color-brand": "#505757", "theme-color-accent": "#FF9D00"},
    "showcase":  {"theme-color-surface": "#E8EEF1", "theme-color-brand": "#1E3D58", "theme-color-accent": "#f5a320"},
    "webtrine":  {"theme-color-surface": "#E8EEF1", "theme-color-brand": "#1E3D58", "theme-color-accent": "#f5a320"},
}
for customer, keys in NEW.items():
    path = f"apps/webtrine/config/customer/{customer}/style.config.json"
    data = json.load(open(path))
    data.update(keys)
    open(path, "w").write(json.dumps(data, indent=2, ensure_ascii=False) + "\n")
    print(customer, "ok")
EOF
```

Expected: five `ok` lines.

- [ ] **Step 3: Check the resolved values in a real browser**

Run:

```bash
cd apps/webtrine
VITE_CUSTOMER=chillpaws node_modules/.bin/vite > ../../.superpowers/vite.log 2>&1 &
for i in $(seq 1 60); do curl -s -o /dev/null http://localhost:3000 && break; sleep 1; done
node -e '
const { createRequire } = require("module");
const { chromium } = createRequire(process.cwd() + "/package.json")("@playwright/test");
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await p.waitForTimeout(1500);
  console.log(await p.evaluate(() => {
    const out = {};
    for (const t of ["white","black","surface","surface-alt","brand","accent","hover-fill","on-accent"]) {
      const d = document.createElement("div"); d.style.color = `var(--theme-color-${t})`;
      document.body.appendChild(d); out[t] = getComputedStyle(d).color; d.remove();
    }
    return out;
  }));
  await b.close();
})();'
lsof -tiTCP:3000 -sTCP:LISTEN | xargs kill 2>/dev/null; true
```

Expected:

```
{ white: 'rgb(255, 255, 255)', black: 'rgb(0, 0, 0)', surface: 'rgb(244, 225, 201)', 'surface-alt': 'rgb(242, 217, 187)', brand: 'rgb(86, 47, 12)', accent: 'rgb(140, 72, 32)', 'hover-fill': 'rgb(242, 217, 187)', 'on-accent': 'oklch(1 0 0)' }
```

- [ ] **Step 4: Run the unit tests**

Run: `cd apps/webtrine && npx vitest run --config vitest.component.config.ts`
Expected: all tests pass.

- [ ] **Step 5: Commit**

```bash
git add apps/webtrine/src/theme/customer/default/globalStyle.css apps/webtrine/config/customer/*/style.config.json
git commit -m "feat(theme): add 60-30-10 color tokens alongside the old ones"
```

---

### Task 4: Icon colors accept theme role names

Introduces one approved change: dipaolo's `display` icons go from `orange` (`#FFA500`) to accent `#FF9D00`.

**Files:**
- Create: `apps/webtrine/src/utils/iconColor.utils.ts`
- Create: `apps/webtrine/src/utils/__tests__/iconColor.utils.spec.ts`
- Create: `apps/webtrine/src/assets/icons/iconColor.stories.tsx`
- Modify: the 33 files in `apps/webtrine/src/assets/icons/` that contain `{color}`
- Modify: `apps/webtrine/src/design-system/components/display/display.component.tsx:22`

- [ ] **Step 1: Write the failing test**

Create `apps/webtrine/src/utils/__tests__/iconColor.utils.spec.ts`:

```ts
import { describe, expect, it } from "vitest";

import { iconColor } from "../iconColor.utils";

describe("iconColor", () => {
  it("resolves theme role names to their CSS variable", () => {
    expect(iconColor("accent")).toBe("var(--theme-color-accent)");
    expect(iconColor("brand")).toBe("var(--theme-color-brand)");
    expect(iconColor("surface")).toBe("var(--theme-color-surface)");
    expect(iconColor("white")).toBe("var(--theme-color-white)");
    expect(iconColor("black")).toBe("var(--theme-color-black)");
  });

  it("passes any other color through unchanged", () => {
    expect(iconColor("#2563EB")).toBe("#2563EB");
    expect(iconColor("orange")).toBe("orange");
    expect(iconColor("full")).toBe("full");
    expect(iconColor("currentColor")).toBe("currentColor");
  });
});
```

- [ ] **Step 2: Run it to make sure it fails**

Run: `cd apps/webtrine && npx vitest run --config vitest.component.config.ts src/utils/__tests__/iconColor.utils.spec.ts`
Expected: FAIL, because `../iconColor.utils` does not exist.

- [ ] **Step 3: Write the helper**

Create `apps/webtrine/src/utils/iconColor.utils.ts`:

```ts
const THEME_COLOR_ROLES = ["white", "black", "surface", "brand", "accent"];

/**
 * Resolves a theme role name ("accent", "brand"...) to its CSS variable.
 * Any other value (hex, CSS keyword, "full") passes through unchanged.
 */
export const iconColor = (color: string): string =>
  THEME_COLOR_ROLES.includes(color) ? `var(--theme-color-${color})` : color;
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `cd apps/webtrine && npx vitest run --config vitest.component.config.ts src/utils/__tests__/iconColor.utils.spec.ts`
Expected: PASS (2 tests).

- [ ] **Step 5: Route every icon's `color` through the helper**

Run:

```bash
cd apps/webtrine/src/assets/icons
for f in $(grep -lE '(fill|stroke|color)=\{color\}' *.component.tsx); do
  perl -pi -e 's/\b(fill|stroke|color)=\{color\}/$1={iconColor(color)}/g' "$f"
  perl -0pi -e 's/\A/import { iconColor } from "..\/..\/utils\/iconColor.utils";\n\n/' "$f"
done
grep -lE '(fill|stroke|color)=\{color\}' *.component.tsx | wc -l
grep -l 'iconColor(color)' *.component.tsx | wc -l
```

Expected: `0`, then the number of files the loop edited (33 today). `color === "full"` checks and `alternateColor` stay untouched on purpose: `"full"` passes through the helper unchanged.

- [ ] **Step 6: Switch dipaolo's display icons to the accent**

In `apps/webtrine/src/design-system/components/display/display.component.tsx`, replace:

```tsx
          <Component color="orange" size={64} />
```

with:

```tsx
          <Component color="accent" size={64} />
```

- [ ] **Step 7: Add the icon color story**

Create `apps/webtrine/src/assets/icons/iconColor.stories.tsx`:

```tsx
import type { Meta, StoryObj } from "@storybook/react";

import Instagram from "./instagram.component";

const MODES = [
  { color: "full", label: "« full » : couleurs du réseau" },
  { color: "accent", label: "accent" },
  { color: "brand", label: "brand" },
  { color: "black", label: "black" },
  { color: "#2563EB", label: "valeur CSS brute (#2563EB)" },
];

const IconColors = () => (
  <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
    {MODES.map(({ color, label }) => (
      <figure key={color} style={{ margin: 0, textAlign: "center" }}>
        <Instagram color={color} size={48} />
        <figcaption>{label}</figcaption>
      </figure>
    ))}
  </div>
);

const meta: Meta<typeof IconColors> = {
  title: "Design System/Icônes/Couleurs",
  component: IconColors,
  parameters: { layout: "centered" },
};

export default meta;
type Story = StoryObj<typeof IconColors>;

/** La prop `color` d'une icône accepte un rôle du thème, « full » ou n'importe quelle couleur CSS. */
export const Modes: Story = {};
```

- [ ] **Step 8: Typecheck, lint and unit tests**

Run: `pnpm typecheck && pnpm lint && (cd apps/webtrine && npx vitest run --config vitest.component.config.ts)`
Expected: no errors; all tests pass. If `pnpm lint` reports import order in an icon file, run `pnpm lint --fix` and re-run.

- [ ] **Step 9: Strict screenshots for dipaolo, and one zero-change check**

Run `VISUAL_MAX_DIFF_PIXELS=0 pnpm test:e2e:dipaolo` and open the report.
Expected: only the pages that render the `display` block differ, and only in the icon color (orange to a slightly deeper orange). Then run `VISUAL_MAX_DIFF_PIXELS=0 pnpm test:e2e:chillpaws`; expected: no difference outside the noise list. Free port 3000.

- [ ] **Step 10: Commit**

```bash
git add apps/webtrine/src/utils/iconColor.utils.ts apps/webtrine/src/utils/__tests__/iconColor.utils.spec.ts apps/webtrine/src/assets/icons apps/webtrine/src/design-system/components/display/display.component.tsx
git commit -m "feat(icons): accept theme role names as icon colors"
```

---

### Task 5: Rename white, black, brand, surface and surface-alt (zero render change)

Every mapping in this task resolves to the same hex for every customer that renders it, so the strict comparison must show no new difference.

**Files:**
- Modify: CSS modules under `apps/webtrine/src/design-system/`, and `apps/webtrine/src/theme/customer/default/globalStyle.css` (its global focus rule)
- Not touched: `apps/webtrine/src/theme/customer/*/variables.css` (deleted in Task 11) and `apps/webtrine/src/design-system/tokens/tokens.stories.tsx` (rewritten in Task 11)

- [ ] **Step 1: Apply the exceptions first**

These lines must not follow the general mapping in Step 2:

```bash
cd apps/webtrine/src/design-system
# Light text block rendered only by apt235: secondary is used as a surface here (same hex, #e7e7e7)
perl -pi -e 's/--theme-color-secondary\b/--theme-color-surface-alt/g' components/description/doubleImageDescription.module.css
# Toggle button background: white for every customer that renders it
perl -pi -e 's/--theme-color-background-2\b/--theme-color-white/g' buttons/src/classicButton.module.css
# Text color on the red "remove photo" button
perl -pi -e 's/^(\s*)color: var\(--theme-color-background-1\)/$1color: var(--theme-color-white)/' components/contact/tattooContact.module.css
# Static site-reference color in chillpaws' footer (same hex as its surface-alt)
perl -pi -e 's/--theme-color-hover\b(?!-)/--theme-color-surface-alt/ if $. == 209' footers/bigLogosFooter.module.css
# The hover token used as a static title color: equals the accent for every customer that renders these
perl -pi -e 's/--theme-color-hover\b(?!-)/--theme-color-accent/g' components/prices/allInOne.module.css components/map/leafletMap.module.css components/list/numberedList.module.css components/display/display.module.css
sed -n 209p footers/bigLogosFooter.module.css
```

Expected last line: `  color: var(--theme-color-surface-alt);`

- [ ] **Step 2: Apply the general mapping**

```bash
cd apps/webtrine
FILES=$(grep -rlE --include='*.css' --include='*.tsx' --include='*.ts' \
  -- '--theme-color-(primary|tertiary|secondary|background-1|background-2)' src \
  | grep -v '/variables.css$' | grep -v 'tokens.stories.tsx')
echo "$FILES" | wc -l
perl -pi -e '
  s/--theme-color-primary\b/--theme-color-white/g;
  s/--theme-color-tertiary\b/--theme-color-black/g;
  s/--theme-color-secondary\b/--theme-color-brand/g;
  s/--theme-color-background-1\b/--theme-color-surface/g;
  s/--theme-color-background-2\b/--theme-color-surface-alt/g;
' $FILES
```

- [ ] **Step 3: Check that nothing was missed**

Run: `grep -rnE -- '--theme-color-(primary|tertiary|secondary|background-1|background-2)\b' apps/webtrine/src | grep -v '/variables.css:' | grep -v 'tokens.stories.tsx'`
Expected: no output.

- [ ] **Step 4: Typecheck and unit tests**

Run: `pnpm typecheck && (cd apps/webtrine && npx vitest run --config vitest.component.config.ts)`
Expected: pass.

- [ ] **Step 5: Strict screenshots, all customers**

Run the five strict runs, one customer at a time, reviewing each report.
Expected: no difference other than the noise list and the Task 4 dipaolo `display` icons. Free port 3000.

- [ ] **Step 6: Commit**

```bash
git add apps/webtrine/src
git commit -m "refactor(theme): rename white, black, brand, surface and surface-alt tokens"
```

---

### Task 6: Merge `quaternary` and `foreground-1` into `accent`

Introduces these approved changes:
- **apt235:** the "Leave us a review" button background (home) and the Instagram handles (Artists page) go from `#666666` to black.
- **showcase:** every title that used `foreground-1` (`description .sectionTitle`, `imageList .title`, `dataTable .tableTitle`) and the footer site reference go from black to gold `#f5a320`.

**Files:**
- Modify: CSS modules under `apps/webtrine/src/design-system/` that use `quaternary` or `foreground-1`
- Modify: `apps/webtrine/src/design-system/footers/classicFooter.component.tsx:79` (inline style)

- [ ] **Step 1: Keep apt235's muted greys identical**

apt235's accent becomes black. Its grey placeholder and open-menu hover and active link must stay `#666666`. 60% black over white is exactly `#666666`.

```bash
cd apps/webtrine/src/design-system
perl -pi -e 's/var\(--theme-color-quaternary\)/color-mix(in srgb, var(--theme-color-black) 60%, transparent)/g' components/contact/tattooContact.module.css navbars/clearGlassNavbar.module.css
grep -c 'color-mix(in srgb, var(--theme-color-black) 60%, transparent)' components/contact/tattooContact.module.css navbars/clearGlassNavbar.module.css
```

Expected: `components/contact/tattooContact.module.css:1` and `navbars/clearGlassNavbar.module.css:2`.

- [ ] **Step 2: Apply the mapping**

```bash
cd apps/webtrine
FILES=$(grep -rlE --include='*.css' --include='*.tsx' --include='*.ts' \
  -- '--theme-color-(quaternary|foreground-1)' src \
  | grep -v '/variables.css$' | grep -v 'tokens.stories.tsx')
perl -pi -e 's/--theme-color-quaternary\b/--theme-color-accent/g; s/--theme-color-foreground-1\b/--theme-color-accent/g' $FILES
grep -rnE -- '--theme-color-(quaternary|foreground-1)\b' src | grep -v '/variables.css:' | grep -v 'tokens.stories.tsx'
```

Expected: no output from the last command.

- [ ] **Step 3: Typecheck and unit tests**

Run: `pnpm typecheck && (cd apps/webtrine && npx vitest run --config vitest.component.config.ts)`
Expected: pass. The classicFooter integration test mocks the icons and doesn't assert colors.

- [ ] **Step 4: Strict screenshots, all customers**

Expected differences, on top of the earlier tasks:
- **apt235:** the home page (review button) and the Artists page (Instagram handles).
- **showcase:** every page (footer site reference), plus the section titles on the pages with a `description` block, the `imageList` title on the home page, and the `dataTable` title on `/prestation`.
- **chillpaws, dipaolo, webtrine:** no new difference.

Free port 3000.

- [ ] **Step 5: Commit**

```bash
git add apps/webtrine/src
git commit -m "refactor(theme): merge quaternary and foreground-1 into accent"
```

---

### Task 7: Accent buttons get `on-accent` text and a derived hover

Introduces one approved change: on dipaolo, webtrine and showcase, the contact form button text (`/contact`) goes from white to black. chillpaws and apt235 keep white text (dark accents).

**Files:**
- Modify: `apps/webtrine/src/design-system/buttons/src/callToAction.module.css` (`.primary`, `.secondary`)
- Modify: `apps/webtrine/src/design-system/components/contact/defaultContact.module.css` (`.button`)
- Modify: `apps/webtrine/src/design-system/components/description/artistDescription.module.css` (`.button`)
- Modify: `apps/webtrine/src/design-system/components/gallery/gallery.module.css` (link hover text)

- [ ] **Step 1: CallToAction variants**

In `callToAction.module.css`, replace:

```css
.primary {
  background-color: var(--theme-color-quinary);
  color: var(--theme-color-black);

  &:hover,
  &:focus {
    background-color: var(--theme-color-accent);
    color: var(--theme-color-white);
  }
}

.secondary {
  background-color: var(--theme-color-accent);
  color: var(--theme-color-white);

  &:hover,
  &:focus {
    background-color: var(--theme-color-quinary);
    color: var(--theme-color-black);
  }
}
```

with:

```css
.primary {
  background-color: var(--theme-color-brand);
  color: var(--theme-color-white);

  &:hover,
  &:focus {
    background-color: var(--theme-color-hover-fill);
    color: var(--theme-color-black);
  }
}

.secondary {
  background-color: var(--theme-color-accent);
  color: var(--theme-color-on-accent);

  &:hover,
  &:focus {
    background-color: color-mix(
      in oklch,
      var(--theme-color-accent) 85%,
      var(--theme-color-on-accent)
    );
    color: var(--theme-color-on-accent);
  }
}
```

- [ ] **Step 2: Contact form button**

In `defaultContact.module.css`, replace:

```css
  color: var(--theme-color-white);
  background-color: var(--theme-color-accent);
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background-color: var(--theme-color-brand);
  }
```

with:

```css
  color: var(--theme-color-on-accent);
  background-color: var(--theme-color-accent);
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background-color: color-mix(
      in oklch,
      var(--theme-color-accent) 85%,
      var(--theme-color-on-accent)
    );
  }
```

- [ ] **Step 3: apt235's "PRENDRE RDV" button**

In `artistDescription.module.css`, replace:

```css
.button {
  background: var(--theme-color-black);
  color: var(--theme-color-white);
```

with:

```css
.button {
  background: var(--theme-color-accent);
  color: var(--theme-color-on-accent);
```

Then, in the same file, replace:

```css
  &:hover,
  &:focus-visible {
    background: var(--theme-color-accent);
  }
```

with:

```css
  &:hover,
  &:focus-visible {
    background: color-mix(
      in oklch,
      var(--theme-color-accent) 85%,
      var(--theme-color-on-accent)
    );
  }
```

- [ ] **Step 4: Gallery link hover text**

Run: `perl -pi -e 's/var\(--theme-color-white\)/var(--theme-color-on-accent)/g' apps/webtrine/src/design-system/components/gallery/gallery.module.css && grep -n 'on-accent' apps/webtrine/src/design-system/components/gallery/gallery.module.css`
Expected: exactly one line, inside the link's `&:hover, &:focus` block.

- [ ] **Step 5: Strict screenshots for dipaolo, webtrine, showcase and apt235**

Expected new differences: the `/contact` page of dipaolo, webtrine and showcase (button text). apt235: no new difference, because the "PRENDRE RDV" button stays black with white text. Free port 3000.

- [ ] **Step 6: Commit**

```bash
git add apps/webtrine/src/design-system
git commit -m "feat(theme): accent buttons use on-accent text and a derived hover"
```

---

### Task 8: Leftovers, utility colors and inline links

Introduces these approved changes:
- **chillpaws:** the `/tarifs` table rows go from `#fff4e6` to white, and the active testimonial dot (home) goes from blue to accent brown.
- **showcase:** the "Aller au formulaire de contact" button text goes from navy to black.
- **webtrine and showcase:**
  - The `allInOne` price and button (`/prestation`) go from blue to gold, with black button text.
  - Links inside text (`/presentation`, `/accessibilite`) go from blue to `#b67815`.

**Files:**
- Modify: `apps/webtrine/src/design-system/components/dataTable/multiDataTable.module.css`, `components/dataTable/dataTable.module.css`
- Modify: `apps/webtrine/src/design-system/buttons/src/classicButton.module.css`
- Modify: `apps/webtrine/src/design-system/components/list/imageList.module.css`
- Modify: `apps/webtrine/src/design-system/components/prices/allInOne.module.css`, `components/prices/multiplePrices.module.css`
- Modify: `apps/webtrine/src/design-system/components/description/description.module.css`
- Modify: `apps/webtrine/src/design-system/components/testimonial/testimonial.module.css`, `components/testimonial/testimonialQuote.module.css`
- Modify: `apps/webtrine/src/design-system/navbars/modernNavbar.module.css`, `apps/webtrine/src/design-system/example/example.module.css`

- [ ] **Step 1: The three one-token leftovers**

```bash
cd apps/webtrine/src/design-system
perl -pi -e 's/--theme-color-background-3\b/--theme-color-white/g' components/dataTable/multiDataTable.module.css
perl -pi -e 's/--theme-color-foreground-2\b/--theme-color-black/g' buttons/src/classicButton.module.css
perl -0pi -e 's/\n\n  &:focus \{\n    outline: 2px solid var\(--theme-color-foreground-2\);\n    outline-offset: 2px;\n  \}//' components/list/imageList.module.css
grep -c 'foreground-2' components/list/imageList.module.css
```

Expected: `0`. The `imageList` focus outline is removed, and focus now uses the global focus style.

- [ ] **Step 2: Price blocks**

```bash
cd apps/webtrine/src/design-system/components/prices
perl -pi -e '
  s/--theme-color-utility-4\b/--theme-color-accent/g;
  s/^(\s*)color: var\(--theme-color-white\)/$1color: var(--theme-color-on-accent)/;
  s/background-color: #0056b3;/background-color: color-mix(in oklch, var(--theme-color-accent) 85%, var(--theme-color-on-accent));/;
' allInOne.module.css multiplePrices.module.css
grep -n 'on-accent\|accent)' allInOne.module.css multiplePrices.module.css
```

Expected: in each file, the price color and the `.actionButton` background use `accent`, the `.actionButton` text uses `on-accent`, and `allInOne`'s `.actionButton:hover` uses the `color-mix`. `background: var(--theme-color-white)` on the cards is untouched, because the `color:` pattern is anchored at the start of the line.

- [ ] **Step 3: Links inside text (approved in Q21)**

In `components/description/description.module.css`, replace:

```css
.text {
  a {
    font-size: inherit;
    color: var(--theme-color-utility-4);
    text-decoration: none;
    background: linear-gradient(
        var(--theme-color-utility-4),
        var(--theme-color-utility-4)
      )
      center bottom / 100% 1px no-repeat;
    transition:
      background-size 300ms ease-in-out,
      color 300ms ease-in-out;

    &:hover,
    &:focus-visible {
      background-size: 100% 100%;
      color: var(--theme-color-white);
    }
  }
}
```

with:

```css
.text {
  a {
    --link-color: color-mix(
      in oklch,
      var(--theme-color-accent) 80%,
      var(--theme-color-black)
    );

    font-size: inherit;
    color: var(--link-color);
    text-decoration: none;
    background: linear-gradient(var(--link-color), var(--link-color)) center
      bottom / 100% 1px no-repeat;
    transition:
      background-size 300ms ease-in-out,
      color 300ms ease-in-out;

    &:hover,
    &:focus-visible {
      background-image: linear-gradient(
        var(--theme-color-accent),
        var(--theme-color-accent)
      );
      background-size: 100% 100%;
      color: var(--theme-color-on-accent);
    }
  }
}
```

- [ ] **Step 4: The description button link becomes an accent button**

In the same file, replace:

```css
  border: 2px solid var(--theme-color-utility-4);
  border-radius: 50px;
  background-color: var(--theme-color-utility-4);
  color: var(--theme-color-white);
```

with:

```css
  border: 2px solid var(--theme-color-accent);
  border-radius: 50px;
  background-color: var(--theme-color-accent);
  color: var(--theme-color-on-accent);
```

Then replace:

```css
    background-color: var(--theme-color-hover);
    border-color: var(--theme-color-hover);

    /* Dark text: the hover colors are light (gold, beige) */
    color: var(--theme-color-black);
```

with:

```css
    background-color: color-mix(
      in oklch,
      var(--theme-color-accent) 85%,
      var(--theme-color-on-accent)
    );
    border-color: color-mix(
      in oklch,
      var(--theme-color-accent) 85%,
      var(--theme-color-on-accent)
    );
    color: var(--theme-color-on-accent);
```

Run: `grep -nE 'utility-4|theme-color-hover([^-a-z]|$)' apps/webtrine/src/design-system/components/description/description.module.css`
Expected: no output.

- [ ] **Step 5: Testimonials (approved in Q20: the dot becomes accent, the stars stay `utility-3`)**

```bash
cd apps/webtrine/src/design-system/components/testimonial
# Focus outlines first: the global focus style covers them
perl -0pi -e 's/\n\n  &:focus-visible \{\n    outline: 2px solid var\(--theme-color-utility-4, #007bff\);\n    outline-offset: 2px;\n  \}//' testimonial.module.css
perl -0pi -e 's/\n\n  &:focus-visible \{\n    outline: 2px solid var\(--theme-color-hover\);\n    outline-offset: 2px;\n  \}//' testimonialQuote.module.css
perl -pi -e 's/var\(--theme-color-utility-4, #007bff\)/var(--theme-color-accent)/g' testimonial.module.css
perl -pi -e '
  s/--theme-color-utility-4\b/--theme-color-accent/g;
  s/^(\s*)color: var\(--theme-color-white\)/$1color: var(--theme-color-on-accent)/;
  s/^(\s*)color: var\(--theme-color-hover\)/$1color: var(--theme-color-utility-3)/;
  s/--theme-color-hover\b(?!-)/--theme-color-accent/g;
' testimonialQuote.module.css
grep -nE 'utility-4|theme-color-hover([^-a-z]|$)|outline: 2px solid var\(--theme-color-(utility-4|hover)' testimonial.module.css testimonialQuote.module.css
```

Expected: no output. `testimonial.module.css:157` (stars, `utility-3`) is untouched.

- [ ] **Step 6: Unused components: modernNavbar and the example**

```bash
cd apps/webtrine/src/design-system
perl -0pi -e 's/\n\n  &:focus-visible \{\n    outline: 2px solid var\(--theme-color-utility-4\);\n    outline-offset: -?2px;\n  \}//g' navbars/modernNavbar.module.css
perl -pi -e 's/--theme-color-utility-4\b/--theme-color-accent/g' navbars/modernNavbar.module.css
perl -pi -e 's/--theme-color-utility-4\b/--theme-color-accent/g; s/^(\s*)color: var\(--theme-color-white\)/$1color: var(--theme-color-on-accent)/' example/example.module.css
grep -cE 'utility-4|outline: 2px' navbars/modernNavbar.module.css example/example.module.css
```

Expected: `navbars/modernNavbar.module.css:0` and `example/example.module.css:0`.

- [ ] **Step 7: dataTable focus states**

```bash
cd apps/webtrine/src/design-system/components/dataTable
perl -0pi -e 's/\n\s*outline: 2px solid var\(--theme-color-utility-4\);\n\s*outline-offset: -2px;//g' dataTable.module.css
perl -pi -e 's/background-color: var\(--theme-color-surface\)/background-color: var(--theme-color-hover-fill)/g' dataTable.module.css
grep -nE 'utility-4|surface\)' dataTable.module.css
```

Expected: one line only, the `.tableHeader` rule's `background: var(--theme-color-surface);`. The focus and row-hover fills now use `hover-fill`, which equals `surface` for showcase and webtrine.

- [ ] **Step 8: Check that no interactive utility color is left**

Run: `grep -rnE -- '--theme-color-utility-4' apps/webtrine/src | grep -v '/variables.css:' | grep -v tokens.stories.tsx | grep -v globalStyle.css`
Expected: no output.

- [ ] **Step 9: Typecheck, unit tests, strict screenshots**

Run: `pnpm typecheck && (cd apps/webtrine && npx vitest run --config vitest.component.config.ts)`, then the five strict runs.

Expected new differences:
- **chillpaws:** `/tarifs` (table rows) and the home page (testimonial dot).
- **showcase:**
  - every page with a banner toggle button (button text)
  - `/prestation` (`allInOne`)
  - `/presentation` and `/accessibilite` (link)
- **webtrine:** `/prestation` (`allInOne`), plus `/presentation` and `/accessibilite` (link).
- **apt235, dipaolo:** none.

Free port 3000.

- [ ] **Step 10: Commit**

```bash
git add apps/webtrine/src/design-system
git commit -m "refactor(theme): retire background-3, foreground-2 and interactive utility colors"
```

---

### Task 9: Hover rules

The page as it renders without interaction must not change. Only hover and focus looks change.

**Files:**
- Modify: `apps/webtrine/src/design-system/navbars/classicNavbar.module.css`
- Modify: `apps/webtrine/src/design-system/footers/bigLogosFooter.module.css`
- Modify: `apps/webtrine/src/design-system/components/contact/tattooContact.module.css`, `components/banner/contactBanner.module.css`, `components/cards/actionCardsList.module.css`, `components/q&a/q&a.module.css`, `components/dataTable/multiDataTable.module.css`

- [ ] **Step 1: Navbar links on brand: text unchanged, accent underline (Q14)**

In `classicNavbar.module.css`, replace:

```css
.link:hover,
.link:focus-visible {
  color: var(--theme-color-hover);
  border-bottom: 2px solid var(--theme-color-hover);
}
```

with:

```css
.link:hover,
.link:focus-visible {
  border-bottom: 2px solid var(--theme-color-accent);
}
```

Replace:

```css
.subCategoryContainer .link {
  color: var(--theme-color-black);
  padding: 10px;
  border-bottom: none;
}

.subCategoryContainer .link:hover,
.subCategoryContainer .link:focus-visible {
  border-bottom: none;
  color: var(--theme-color-hover);
}
```

with:

```css
.subCategoryContainer .link {
  color: var(--theme-color-white);
  padding: 10px;
  border-bottom: 2px solid transparent;
}

.subCategoryContainer .link:hover,
.subCategoryContainer .link:focus-visible {
  border-bottom: 2px solid var(--theme-color-accent);
}
```

Replace:

```css
.sidebar .link:hover,
.sidebar .link:focus-visible {
  color: var(--theme-color-hover);
}
```

with:

```css
.sidebar .link:hover,
.sidebar .link:focus-visible {
  border-bottom: 2px solid var(--theme-color-accent);
}
```

- [ ] **Step 2: chillpaws' footer links**

The menu links and the icon-only social links share the same hover block. A `box-shadow` underline works for both and causes no layout shift. The `:focus-visible` outlines go away: the global `*:focus-visible` rule in `globalStyle.css` already overrides them with `!important`.

```bash
cd apps/webtrine/src/design-system/footers
perl -0pi -e 's/  &:hover,\n  &:focus \{\n    color: var\(--theme-color-hover\);\n    outline: none;\n  \}/  &:hover,\n  &:focus {\n    box-shadow: 0 2px 0 var(--theme-color-accent);\n    outline: none;\n  }/g' bigLogosFooter.module.css
perl -0pi -e 's/\n\n  &:focus-visible \{\n    outline: 2px solid var\(--theme-color-hover\);\n    outline-offset: 2px;\n  \}//g' bigLogosFooter.module.css
grep -nE 'theme-color-hover([^-a-z]|$)|box-shadow: 0 2px 0' bigLogosFooter.module.css
```

Expected: two `box-shadow: 0 2px 0 var(--theme-color-accent);` lines and no `theme-color-hover`.

- [ ] **Step 3: Light elements use `hover-fill` (Q15)**

```bash
cd apps/webtrine/src/design-system/components
perl -pi -e 's/--theme-color-hover\b(?!-)/--theme-color-hover-fill/g' contact/tattooContact.module.css banner/contactBanner.module.css cards/actionCardsList.module.css
perl -pi -e 's/--theme-color-quinary\b/--theme-color-hover-fill/g' 'q&a/q&a.module.css'
perl -pi -e 's/background-color: var\(--theme-color-surface\)/background-color: var(--theme-color-hover-fill)/' dataTable/multiDataTable.module.css
grep -n 'hover-fill' dataTable/multiDataTable.module.css
```

Expected: one line, inside `.tableRow` `&:hover`. `actionCardsList`'s brand button hover becomes `hover-fill` with black text, which is identical for chillpaws (`#F2D9BB`).

- [ ] **Step 4: Check that the hover token and `quinary` are gone**

Run: `grep -rnE -- '--theme-color-(hover|quinary)([^-a-z]|$)' apps/webtrine/src | grep -v '/variables.css:' | grep -v tokens.stories.tsx`
Expected: no output.

- [ ] **Step 5: Strict screenshots, all customers**

Expected: no new difference compared to Task 8.

- [ ] **Step 6: Check the hover states by hand**

Run `VITE_CUSTOMER=chillpaws pnpm dev`, open http://localhost:3000, and hover:
- a navbar link: white text with a brown underline;
- a footer link: brown underline;
- a `/tarifs` table row: `#F2D9BB`;
- a `/faq` question: `#F2D9BB`.

Then run `VITE_CUSTOMER=webtrine pnpm dev` and hover:
- a navbar link: gold underline;
- the `/contact` button: darker gold, black text;
- the link on `/presentation`: gold fill, black text.

Stop the server and free port 3000.

- [ ] **Step 7: Commit**

```bash
git add apps/webtrine/src/design-system
git commit -m "feat(theme): hover rules without the hover token"
```

---

### Task 10: Fix the three broken color declarations

No static render change: the submenu is used by no customer, and the other two fixes only show on focus or on a form error.

**Files:**
- Modify: `apps/webtrine/src/design-system/navbars/classicNavbar.module.css:107`
- Modify: `apps/webtrine/src/design-system/components/contact/tattooContact.module.css`

- [ ] **Step 1: Apply the fixes**

```bash
cd apps/webtrine/src/design-system
perl -pi -e 's/var\(--color-secondary\)/var(--theme-color-brand)/' navbars/classicNavbar.module.css
perl -ni -e 'print unless /box-shadow: 0 0 0 3px rgba\(var\(--theme-color-white\)/' components/contact/tattooContact.module.css
perl -pi -e 's/background-color: rgba\(var\(--theme-color-utility-1\), 0\.1\);/background-color: color-mix(in srgb, var(--theme-color-utility-1) 10%, transparent);/' components/contact/tattooContact.module.css
grep -rnE 'color-secondary|rgba\(var\(' navbars/classicNavbar.module.css components/contact/tattooContact.module.css
```

Expected: no output.

- [ ] **Step 2: Strict screenshots for apt235 and chillpaws**

Expected: no new difference. Free port 3000.

- [ ] **Step 3: Commit**

```bash
git add apps/webtrine/src/design-system
git commit -m "fix(theme): repair three broken color declarations"
```

---

### Task 11: Remove the old tokens

**Files:**
- Modify: the 5 `apps/webtrine/config/customer/*/style.config.json`
- Delete: the 5 `apps/webtrine/src/theme/customer/*/variables.css`
- Modify: `apps/webtrine/src/App.tsx:93-104`, `apps/webtrine/.storybook/preview.tsx:30-31`
- Modify: `apps/webtrine/src/design-system/tokens/tokens.stories.tsx:36-101`
- Modify: `apps/simulator/tests/files.test.ts:37`

- [ ] **Step 1: Write the final customer configs**

Write `apps/webtrine/config/customer/apt235/style.config.json`:

```json
{
  "theme-color-surface": "#ffffff",
  "theme-color-surface-alt": "#e7e7e7",
  "theme-color-brand": "#e7e7e7",
  "theme-color-accent": "#000000",
  "theme-color-utility-1": "#ff4444",
  "theme-color-utility-2": "#44ff44",
  "theme-color-utility-3": "#ff8800",
  "theme-color-utility-4": "#4488ff"
}
```

Write `apps/webtrine/config/customer/chillpaws/style.config.json`:

```json
{
  "theme-color-surface": "#F4E1C9",
  "theme-color-surface-alt": "#F2D9BB",
  "theme-color-brand": "#562F0C",
  "theme-color-accent": "#8C4820",
  "theme-color-utility-1": "#DC2626",
  "theme-color-utility-2": "#16A34A",
  "theme-color-utility-3": "#EA580C",
  "theme-color-utility-4": "#2563EB"
}
```

Write `apps/webtrine/config/customer/dipaolo/style.config.json`:

```json
{
  "theme-color-surface": "#E8EEF1",
  "theme-color-brand": "#505757",
  "theme-color-accent": "#FF9D00",
  "theme-color-utility-1": "#DC2626",
  "theme-color-utility-2": "#16A34A",
  "theme-color-utility-3": "#EA580C",
  "theme-color-utility-4": "#2563EB"
}
```

Write both `apps/webtrine/config/customer/showcase/style.config.json` and `apps/webtrine/config/customer/webtrine/style.config.json` with:

```json
{
  "comment1": "=== 60-30-10 PALETTE ===",
  "theme-color-surface": "#E8EEF1",
  "theme-color-surface-comment": "60 - Light grey - page and section backgrounds",
  "theme-color-brand": "#1E3D58",
  "theme-color-brand-comment": "30 - Dark blue - navbar, footer, full-width sections",
  "theme-color-accent": "#f5a320",
  "theme-color-accent-comment": "10 - Gold - CTAs, links, section titles",
  "comment2": "=== UTILITY COLORS (status only) ===",
  "theme-color-utility-1": "#DC2626",
  "theme-color-utility-1-comment": "Red - Error, danger",
  "theme-color-utility-2": "#16A34A",
  "theme-color-utility-2-comment": "Green - Success, valid",
  "theme-color-utility-3": "#EA580C",
  "theme-color-utility-3-comment": "Orange - Warning, alert, rating stars",
  "theme-color-utility-4": "#2563EB",
  "theme-color-utility-4-comment": "Blue - Info"
}
```

- [ ] **Step 2: Delete the per-customer color files and their imports**

Run: `git rm apps/webtrine/src/theme/customer/{apt235,chillpaws,dipaolo,showcase,webtrine}/variables.css`

In `apps/webtrine/src/App.tsx`, delete this block and the blank line after it:

```tsx
  useEffect(() => {
    const loadCustomerStyles = async () => {
      try {
        // Dynamically import customer-specific CSS variables
        await import(`./theme/customer/${customer}/variables.css`);
      } catch (error) {
        console.error("Error loading customer styles:", error);
      }
    };

    loadCustomerStyles();
  }, [customer]); // Trigger re-load when `customer` changes
```

`customer` stays, because it is still used at line 143.

In `apps/webtrine/.storybook/preview.tsx`, replace:

```tsx
      try {
        // Dynamically import customer-specific CSS variables
        await import(`../src/theme/customer/${customer}/variables.css`);

        // Load customer-specific style config
```

with:

```tsx
      try {
        // Load customer-specific style config
```

- [ ] **Step 3: Rewrite the token story**

In `apps/webtrine/src/design-system/tokens/tokens.stories.tsx`, replace everything from `      {/* Brand Palette */}` through the closing `</section>` of `{/* Extended Palette */}` (the section ending just before `{/* Typography Sizes */}`) with:

```tsx
      {/* 60-30-10 Palette */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Palette 60-30-10</h2>
        <div className={styles.colorGrid}>
          <ColorSwatch
            name="Surface (60)"
            variable="--theme-color-surface"
            description="Fonds de page et de section"
          />
          <ColorSwatch
            name="Surface alt"
            variable="--theme-color-surface-alt"
            description="Sections alternées, conteneur de page (blanc par défaut)"
          />
          <ColorSwatch
            name="Brand (30)"
            variable="--theme-color-brand"
            description="Navbar, footer, sections pleine largeur"
          />
          <ColorSwatch
            name="Accent (10)"
            variable="--theme-color-accent"
            description="CTA, liens, titres de section"
          />
          <ColorSwatch name="White" variable="--theme-color-white" />
          <ColorSwatch name="Black" variable="--theme-color-black" />
        </div>
      </section>

      {/* Derived */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Dérivées (non configurables)</h2>
        <div className={styles.colorGrid}>
          <ColorSwatch
            name="Hover fill"
            variable="--theme-color-hover-fill"
            description="Survol des éléments clairs : surface-alt si défini, sinon surface"
          />
          <ColorSwatch
            name="On accent"
            variable="--theme-color-on-accent"
            description="Texte sur fond accent : noir ou blanc selon la clarté de l'accent"
          />
        </div>
      </section>

      {/* Utility Colors */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Utility Colors</h2>
        <div className={styles.colorGrid}>
          <ColorSwatch
            name="Utility 1"
            variable="--theme-color-utility-1"
            description="Rouge - Erreur, danger"
          />
          <ColorSwatch
            name="Utility 2"
            variable="--theme-color-utility-2"
            description="Vert - Succès"
          />
          <ColorSwatch
            name="Utility 3"
            variable="--theme-color-utility-3"
            description="Orange - Alerte, étoiles de notation"
          />
          <ColorSwatch
            name="Utility 4"
            variable="--theme-color-utility-4"
            description="Bleu - Information"
          />
        </div>
      </section>
```

- [ ] **Step 4: Simulator fixture**

In `apps/simulator/tests/files.test.ts`, replace:

```ts
      `${JSON.stringify({ "theme-color-primary": "#fff" }, null, 2)}\n`,
```

with:

```ts
      `${JSON.stringify({ "theme-color-surface": "#fff" }, null, 2)}\n`,
```

- [ ] **Step 5: Check that no old name is left in the apps**

Run: `grep -rnE -- 'theme-color-(primary|secondary|tertiary|quaternary|quinary|hover|background-[0-9]|foreground-[0-9])([^-a-z0-9]|$)' apps/webtrine/src apps/webtrine/.storybook apps/webtrine/config apps/simulator/src apps/simulator/tests`
Expected: no output.

- [ ] **Step 6: Typecheck, lint, unit tests (both apps), Storybook build**

Run: `pnpm typecheck && pnpm lint && (cd apps/webtrine && npx vitest run --config vitest.component.config.ts) && pnpm --filter webtrine-simulator test && pnpm build:storybook`
Expected: all pass. Storybook builds without errors.

- [ ] **Step 7: Strict screenshots, all customers**

Expected: the same differences as after Task 8. Deleting the old tokens must add none. Free port 3000.

- [ ] **Step 8: Commit**

```bash
git add apps/webtrine/config/customer/*/style.config.json apps/webtrine/src/App.tsx apps/webtrine/.storybook/preview.tsx apps/webtrine/src/design-system/tokens/tokens.stories.tsx apps/simulator/tests/files.test.ts
git commit -m "refactor(theme): remove the old color tokens and per-customer variables.css"
```

The `git rm` from Step 2 is already staged.

---

### Task 12: Documentation

**Files:**
- Modify: `apps/webtrine/DESIGN.md`
- Regenerate: `apps/webtrine/.impeccable/design.json`
- Modify: `docs/NEW_CUSTOMER.md`, `docs/COMPONENT_CREATION_GUIDE.md`, `docs/CSS_MODULES_MIGRATION.md`
- Modify: `apps/webtrine/src/design-system/buttons/src/classicButton.docs.md`, `components/description/descriptionB.docs.md`, `components/description/team.docs.md`, `components/alertview/alertview.docs.md`, `navbars/classicNavbar.docs.md`

- [ ] **Step 1: Mechanical rename in the docs**

```bash
perl -pi -e '
  s/--theme-color-primary\b/--theme-color-white/g;
  s/--theme-color-tertiary\b/--theme-color-black/g;
  s/--theme-color-secondary\b/--theme-color-brand/g;
  s/--theme-color-quaternary\b/--theme-color-accent/g;
  s/--theme-color-background-1\b/--theme-color-surface/g;
  s/--theme-color-background-2\b/--theme-color-surface-alt/g;
  s/--theme-color-foreground-1\b/--theme-color-accent/g;
' docs/COMPONENT_CREATION_GUIDE.md docs/CSS_MODULES_MIGRATION.md \
  apps/webtrine/src/design-system/components/description/team.docs.md \
  apps/webtrine/src/design-system/components/alertview/alertview.docs.md \
  apps/webtrine/src/design-system/navbars/classicNavbar.docs.md
```

- [ ] **Step 2: The non-mechanical lines**

In `apps/webtrine/src/design-system/buttons/src/classicButton.docs.md`, replace:

```md
- `--theme-color-background-1` : Couleur de fond du bouton
- `--theme-color-foreground-2` : Couleur du texte
```

with:

```md
- `--theme-color-white` : Couleur de fond du bouton
- `--theme-color-black` : Couleur du texte
```

In `apps/webtrine/src/design-system/components/description/descriptionB.docs.md`, replace the line `- \`--theme-color-foreground-2\` : Couleur du texte` with `- \`--theme-color-accent\` : Couleur du titre, du séparateur et du texte`. Then run `perl -pi -e 's/--theme-color-primary\b/--theme-color-white/g; s/--theme-color-secondary\b/--theme-color-brand/g' apps/webtrine/src/design-system/components/description/descriptionB.docs.md`.

In `apps/webtrine/src/design-system/navbars/classicNavbar.docs.md`, replace the line `- \`--theme-color-hover\` : Couleur au survol` with `- \`--theme-color-accent\` : Soulignement des liens au survol`.

In `docs/COMPONENT_CREATION_GUIDE.md`:
- replace `background: var(--theme-color-hover);` (around line 574) with `background: var(--theme-color-hover-fill);`;
- replace `.button:hover { background: var(--theme-color-hover); }` (around line 589) with `.button:hover { background: var(--theme-color-hover-fill); }`;
- replace the two token-list lines (around lines 782-784, now partly renamed by Step 1) with:

```md
- Palette 60-30-10 (par client) : `--theme-color-surface`, `--theme-color-surface-alt` (optionnel), `--theme-color-brand`, `--theme-color-accent`
- Partagées : `--theme-color-white`, `--theme-color-black` ; dérivées : `--theme-color-hover-fill`, `--theme-color-on-accent`
```

Run `grep -nE 'theme-color-(quinary|foreground-2|hover)([^-a-z0-9]|$)' docs/COMPONENT_CREATION_GUIDE.md` and replace each remaining line by role:
- `quinary` on a CTA background becomes `--theme-color-brand`;
- `foreground-2` becomes `--theme-color-black`;
- a hover background becomes `--theme-color-hover-fill`.

Expected after that: no output.

- [ ] **Step 3: NEW_CUSTOMER.md**

In `docs/NEW_CUSTOMER.md`, replace:

````md
```json
{
  "theme-color-primary": "#1a1a1a",
  "theme-color-secondary": "#ffffff",
  "theme-color-hover": "#e0e0e0"
}
```

**Variables disponibles** : `theme-color-*` uniquement (primary/secondary/tertiary/quaternary/quinary, utility-1/2/3/4, hover, background-1/2/3, foreground-1/2). Les `*-font-size` et `z-index-*` sont communs à tous les clients, dans `src/theme/customer/default/globalStyle.css`.
````

with:

````md
```json
{
  "theme-color-surface": "#F4E1C9",
  "theme-color-brand": "#562F0C",
  "theme-color-accent": "#8C4820",
  "theme-color-utility-1": "#DC2626",
  "theme-color-utility-2": "#16A34A",
  "theme-color-utility-3": "#EA580C",
  "theme-color-utility-4": "#2563EB"
}
```

**Couleurs (règle 60-30-10)** :
- `surface` (60) : fonds de page et de section ;
- `brand` (30) : navbar, footer, sections pleine largeur ;
- `accent` (10) : boutons d'action, liens, titres de section ;
- `surface-alt` (optionnel, blanc par défaut) : second fond des sections alternées ;
- `utility-1..4` : états uniquement (erreur, succès, alerte, info).

Blanc et noir sont fixes et partagés. `hover-fill` et `on-accent` sont calculés à partir des autres couleurs. Tout est défini dans `src/theme/customer/default/globalStyle.css`, avec les `*-font-size` et `z-index-*` communs à tous les clients.
````

Then replace the whole `**\`src/theme/customer/myclient/variables.css\`** :` block (the heading line, the css code block and the `**Note**` line after it) with:

```md
Aucun fichier CSS de couleurs par client : les valeurs de `style.config.json` sont injectées sur `<html>` avec le suffixe `-override` et lues par `globalStyle.css`. Un client n'a besoin d'un dossier `src/theme/customer/myclient/` que pour ses polices (`fonts.css`).
```

- [ ] **Step 4: DESIGN.md**

In `apps/webtrine/DESIGN.md`, replace the frontmatter `colors:` lines 5-14 (from `primary:` through `foreground-2:`, keeping the `utility-*` lines) with:

```yaml
  surface: "#E8EEF1"
  surface-alt: "#ffffff"
  brand: "#1E3D58"
  accent: "#f5a320"
  white: "#ffffff"
  black: "#000000"
```

Replace the `components:` entries `button-toggle` through `navbar` with:

```yaml
  button-toggle:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
    rounded: "{rounded.pill}"
    padding: "15px 30px"
  button-cta-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-cta-secondary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.black}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  card:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.black}"
    rounded: "{rounded.lg}"
    padding: "1rem"
  input:
    textColor: "{colors.black}"
    rounded: "{rounded.field}"
    padding: "10px"
  navbar:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.white}"
    padding: "16px 32px"
```

Replace the whole `## Colors` section, up to (not including) `## Typography`, with:

```md
## Colors

La palette suit la règle 60-30-10. Chaque client choisit trois couleurs, plus une quatrième optionnelle, dans son `style.config.json`. Les rôles ne changent jamais de sens d'un client à l'autre.

### Palette par client
- **Surface** (`surface`, le 60) : fonds de page et de section. Gris brume (#E8EEF1) chez Webtrine, sable (#F4E1C9) chez Chill Paws, blanc chez APT 235.
- **Surface alternée** (`surface-alt`, optionnelle) : second fond des sections alternées (`alternateBackground`) et conteneur de page. Blanc par défaut ; beige (#F2D9BB) chez Chill Paws, gris (#e7e7e7) chez APT 235.
- **Marque** (`brand`, le 30) : navbar, footer, sections pleine largeur. Bleu marine (#1E3D58) chez Webtrine, brun chocolat (#562F0C) chez Chill Paws, gris ardoise (#505757) chez Labo DiPaolo.
- **Accent** (`accent`, le 10) : boutons d'action, liens, titres de section, icônes mises en avant. Or (#f5a320) chez Webtrine, cuivre (#8C4820) chez Chill Paws, orange vif (#FF9D00) chez Labo DiPaolo, noir chez APT 235.

### Partagées et dérivées
- **Blanc** (`white`) et **noir** (`black`) : fixes pour tous les clients.
- **Survol clair** (`hover-fill`) : `surface-alt` si le client l'a défini, sinon `surface`. Jamais configuré.
- **Texte sur accent** (`on-accent`) : noir sur un accent clair, blanc sur un accent foncé, calculé avec `oklch(from var(--theme-color-accent) round(1.21 - l) 0 0)`. Jamais configuré.

### Utility
- **Erreur** (`utility-1`), **Succès** (`utility-2`), **Alerte** (`utility-3`), **Information** (`utility-4`) : réservées aux états et messages, jamais aux éléments interactifs. Seule exception : les étoiles de notation gardent `utility-3`.

### Named Rules
**The Role Not Value Rule.** Un composant ne code jamais une couleur en dur : il lit un rôle `var(--theme-color-*)`. Une nuance qui n'existe pas en token se dérive dans le composant avec `color-mix()` ; on n'ajoute jamais de token pour elle.

**The Hover Rule.** Bouton accent : `color-mix(in oklch, accent 85%, on-accent)`. Bouton de marque et élément clair : fond `hover-fill`, texte noir. Lien sur fond de marque : couleur inchangée, soulignement 2px `accent`. Lien dans un texte : texte et soulignement à `accent` 80 % mêlé de noir, remplissage `accent` et texte `on-accent` au survol. Focus : l'anneau global.

**The Paired Contrast Rule.** Chaque couple fond/texte d'un composant doit atteindre 4.5:1 dans le thème de chaque client. `on-accent` le garantit pour les boutons accent ; les titres en accent sur une surface claire restent à surveiller (or sur gris brume : environ 1.9:1).
```

Then fix the remaining color mentions:
- In the section-margins line (around line 169), replace `à la couleur \`quaternary\`` with `à la couleur \`accent\``.
- Replace the `ToggleButton` bullet's `fond \`background-2\`, texte \`foreground-2\`` with `fond \`white\`, texte \`black\``.
- Replace the `CallToAction` bullet's color clause `variante principale (fond \`quinary\`, texte \`tertiary\`) et secondaire (fond \`quaternary\`, texte \`primary\`) ; au survol les deux couleurs s'échangent` with `variante principale (fond \`brand\`, texte \`white\` ; survol \`hover-fill\` et texte noir) et secondaire (fond \`accent\`, texte \`on-accent\` ; survol accent assombri ou éclairci vers \`on-accent\`)`.
- Replace the focus bullet's `contour 2px \`primary\` décalé de 2px plus un halo 3px \`tertiary\`` with `contour 2px \`white\` décalé de 2px plus un halo 3px \`black\``.
- In the `Background` bullet, replace `\`background-2\`, texte \`tertiary\`` with `\`surface-alt\`, texte \`black\``.
- In the input-style bullet, replace `bordure 1px \`tertiary\`` with `bordure 1px \`black\``.
- In the navbar bullet, replace `fond \`secondary\`` with `fond \`brand\``.
- Delete the `**Don't** utiliser le violet \`quinary\`…` bullet.

Then run `grep -nE '\b(primary|secondary|tertiary|quaternary|quinary|background-[0-9]|foreground-[0-9])\b' apps/webtrine/DESIGN.md` and fix each remaining hit with the same mapping. Expected after that: only hits where these words are not tokens, such as "CTA primary" in a variant name.

- [ ] **Step 5: Regenerate design.json**

Dispatch the `impeccable-documenter` agent with this prompt: "Regenerate `apps/webtrine/.impeccable/design.json` from the updated `apps/webtrine/DESIGN.md` and the shipped code in `apps/webtrine/src` (color tokens are now surface, surface-alt, brand, accent, white, black, hover-fill, on-accent, utility-1..4; webtrine values). Change only that file."
Then run: `grep -cE 'theme-color-(primary|secondary|tertiary|quaternary|quinary|hover|background-[0-9]|foreground-[0-9])([^-a-z0-9]|$)' apps/webtrine/.impeccable/design.json`
Expected: `0`.

- [ ] **Step 6: Check every doc**

Run: `grep -rnE --include='*.md' --include='*.json' -- 'theme-color-(primary|secondary|tertiary|quaternary|quinary|hover|background-[0-9]|foreground-[0-9])([^-a-z0-9]|$)' docs apps/webtrine/DESIGN.md apps/webtrine/.impeccable apps/webtrine/src | grep -v 'docs/superpowers/'`
Expected: no output. Older specs and plans under `docs/superpowers/` are history and stay as they are.

- [ ] **Step 7: Commit**

```bash
git add apps/webtrine/DESIGN.md apps/webtrine/.impeccable/design.json docs/NEW_CUSTOMER.md docs/COMPONENT_CREATION_GUIDE.md docs/CSS_MODULES_MIGRATION.md apps/webtrine/src/design-system
git commit -m "docs(theme): document the 60-30-10 color tokens"
```

---

### Task 13: Final verification

- [ ] **Step 1: Clean tree**

Run: `git status --short`
Expected: only `?? .impeccable/`.

- [ ] **Step 2: All static checks**

Run: `pnpm typecheck && pnpm lint && (cd apps/webtrine && npx vitest run --config vitest.component.config.ts) && pnpm --filter webtrine-simulator test && pnpm build:storybook`
Expected: all pass.

- [ ] **Step 3: Stylelint compared with the baseline**

Run: `npx stylelint "apps/webtrine/src/**/*.css" > .superpowers/stylelint-after.txt 2>&1; diff <(grep -c '✖' .superpowers/stylelint-before.txt) <(grep -c '✖' .superpowers/stylelint-after.txt)`
Expected: no output (same count). If a new problem comes from `oklch(from …)` or `color-mix()`, it is a stylelint rule gap, not a CSS error. Add the narrowest rule exception to `.stylelintrc.json` and mention it in the PR.

- [ ] **Step 4: Build every customer**

Run: `for c in apt235 chillpaws dipaolo showcase webtrine; do VITE_CUSTOMER=$c pnpm --filter webtrine-app exec vite build --outDir build/$c --emptyOutDir || break; done`
Expected: five successful builds. This bypasses `scripts/build.sh`, which asks for a confirmation.

- [ ] **Step 5: Final strict screenshot pass against the Task 2 baseline**

Run the five strict runs and review each report against the spec's [Approved render changes](../specs/2026-12-14-color-tokens-design.md#approved-render-changes) table, line by line. Every difference must be in that table or in `.superpowers/color-tokens-noise.txt`. Free port 3000.

- [ ] **Step 6: Default dev and Storybook start**

Run: `pnpm dev`, wait for `Local: http://localhost:3000`, and stop it. Run `pnpm dev:storybook`, wait for `Storybook ... started`, open the "Design System/Tokens" and "Design System/Icônes/Couleurs" stories, and stop it. Then free ports 3000 and 6006:

```bash
for p in 3000 6006; do lsof -tiTCP:$p -sTCP:LISTEN | xargs kill 2>/dev/null; done; true
```
