# Project overview

**Webtrine** est une application React/Redux multi-clients (Vite + TypeScript) qui produit des sites vitrines
personnalisés pour des PME. Une seule base de code sert plusieurs clients, chacun avec sa configuration, ses
traductions, son thème et ses assets. Les sections (hero, descriptions, cartes…) sont des composants du design
system, **réutilisables d'un client à l'autre**, instanciés et paramétrés par la config JSON du client.

## Avant de commencer : lectures obligatoires

Ce fichier suffit pour la plupart des tâches. Si ta tâche correspond à un déclencheur ci-dessous, ouvre le fichier
indiqué **avant d'écrire du code**.

- Écrire ou modifier du code (composant, CSS Module, types, imports, nommage) → `docs/agents/code-style.md`
- Écrire ou modifier des tests (`__tests__/**`, `*.spec.*`, `*.int.*`, Playwright) → `docs/agents/testing.md`
- Templates, config, i18n, icônes, Redux, analytics, structure du workspace, ajout d'un client → `docs/agents/architecture.md`
- Message de commit → `docs/agents/commits.md`
- Nouveau composant → `docs/COMPONENT_CREATION_GUIDE.md` (via le skill `component-creation`)
- Migration Styled Components → CSS Modules → `docs/CSS_MODULES_MIGRATION.md`
- Breakpoints / media queries → `docs/CUSTOM_MEDIA_QUERIES.md`
- Images, WebP, srcSet → `docs/IMAGE_OPTIMIZATION.md`
- Nouveau client → `docs/NEW_CUSTOMER.md`
- Tests visuels / snapshots → `docs/VISUAL_TESTING.md`

## Non-négociables

1. **Changements minimaux** : impact minimal sur l'existant, solution la plus simple, pas de refacto hors sujet.
2. **Pas de README ni de doc générés** sans demande explicite.
3. **Nouveaux fichiers en TypeScript**, composants fonctionnels avec hooks, pas de `any`.
4. **Nouveaux composants en CSS Modules** (jamais de nouveau styled-component) avec **nesting obligatoire** de tous
   les sélecteurs sous la classe racine, et uniquement les variables de `style.config.json`
   (`var(--nom)`) et les custom media de `apps/webtrine/src/custom-media.css`.
5. **Réutiliser avant de créer** : chercher dans `apps/webtrine/src/design-system/` (et Storybook) un composant ou une
   variante existante avant d'en écrire un nouveau. Une variante client = une valeur de la prop `variant`, pas un
   nouveau composant.
6. **Stories Storybook en français.**
7. **Traductions** : toute clé ajoutée doit exister dans toutes les langues du client.

## 📦 Monorepo

pnpm workspace :

- `apps/webtrine/` — l'application multi-clients (tous les chemins ci-dessous sont relatifs à ce dossier sauf mention)
- `apps/simulator/` — éditeur visuel de config (outil local, à venir ; voir `docs/superpowers/specs/`)
- `config/eslint/` — règles de lint partagées (racine)
- `docs/` — documentation (racine)

Les scripts `pnpm` racine sont relayés vers `apps/webtrine` (`pnpm --filter webtrine-app`). Les arguments positionnels
se résolvent depuis `apps/webtrine/` (ex. `pnpm lint src/App.tsx`).

## 🏗️ Stack

React 19 • Redux Toolkit • TypeScript • Vite 8 (+ `copyCustomerAssetsPlugin`, `vite-plugin-imagemin`) •
CSS Modules (nouveau) + Styled Components 6 (legacy, en migration) • React Router 7 • i18next •
Leaflet • EmailJS / Calendly • Vitest 4 + Testing Library • Playwright • Storybook 10 •
ESLint 9 (flat config) + Prettier + Stylelint • pnpm 12 (réglages dans `pnpm-workspace.yaml` uniquement) • Node 26

## 🏢 Multi-clients

- **Clients** : `apt235`, `chillpaws`, `dipaolo`, `showcase` (défaut), `webtrine`
- **Variable** : `VITE_CUSTOMER=<client>` (défaut `showcase`) ; `TEST_CUSTOMER` pour Playwright
- **Config** : `config/customer/{CLIENT}/config.{lang}.json` (repli sur `config.fr.json`) + `style.config.json`
  (variables CSS : couleurs, tailles de police, z-index)
- **Traductions** : `lang/customer/{CLIENT}/{lang}.json`
- **Thème** : `src/theme/customer/{CLIENT}/` • **Assets** : `public/assets/{CLIENT}/` • **Build** : `build/{CLIENT}/`

### Système de templates

Chaque `config.{lang}.json` décrit le site entier ; `App.tsx` rend dynamiquement chaque template listé :

```json
{
  "client": { "name", "fullName", "contact": { "email", "phone", "mailTemplate" }, "socials": { } },
  "layout": {
    "templates": [
      { "type": "navbars|footers|banner|cards|description|contact|gallery|…", "id": "classicNavbar",
        "datas": { /* props du template, dont "variant" */ } }
    ]
  }
}
```

Détails (chargement, types de templates, Redux, icônes, i18n) : `docs/agents/architecture.md`.

# Skill routing

Les conventions de ce fichier priment sur celles d'un skill. Quand plusieurs skills correspondent, suivre ce tableau ;
un slash command tapé par l'utilisateur prime sur le tableau.

| Tâche | Skills, dans l'ordre |
|---|---|
| Nouveau composant DS | `component-creation` → `impeccable critique` puis `polish` → `emil:*` si animation |
| Variante client d'un composant existant | édition directe : prop `variant` + classe CSS Module + story, activée via `"variant"` dans les `datas` → `impeccable polish` |
| Nouveau client ou nouvelle page | `hallmark` (direction, palette, typo du `style.config.json`) → `component-creation` par composant manquant |
| Styled Components → CSS Modules | `css-modules-migration` |
| Refacto lisibilité | `/simplify` |
| Bug ou performance | `superpowers:systematic-debugging` (mesure avant/après pour la perf) |
| SEO | `claude-seo:*` (`seo-technical`, `seo-schema`, `seo-hreflang`, `seo-local`, `seo-sitemap`) |
| Textes clients (`lang/customer/*`) | `marketing-skills:copywriting` → `humanizer` |
| Vérification visuelle | `pnpm test:e2e:<client>` + Storybook ; `emil:fix-layout-shift` ou `emil:break-ui` sur une régression ; `impeccable audit` pour a11y et responsive |
| Relecture d'un spec ou d'un plan (`docs/`) | `egm:egm-review` |
| Avant d'annoncer « terminé » | `superpowers:verification-before-completion` |

- **Brainstorming** : `component-creation` pour un composant isolé ; `superpowers:brainstorming` (ou `/grill-me`) pour
  une fonctionnalité qui touche plusieurs composants ou la config.
- **Doublons** : TDD → `superpowers:test-driven-development` ; revue de code → `/code-review`.
- **`ponytail`** s'active à chaque prompt : il règle la taille du diff et s'efface devant ce fichier et devant les
  fichiers qu'impose un skill (les 6 de `component-creation`).

# Commandes

```bash
pnpm dev                                   # client par défaut (showcase)
VITE_CUSTOMER=chillpaws pnpm dev           # client précis
VITE_CUSTOMER=<client> pnpm build          # build/<client>/ (build.sh demande confirmation)
VITE_CUSTOMER=<client> pnpm dev:serve      # servir le build
pnpm dev:storybook                         # Storybook (port 6006) • pnpm build:storybook

pnpm test                                  # Vitest (watch en interactif)
pnpm test:e2e:<client>                     # Playwright, captures multi-viewports (apt235, chillpaws, dipaolo, showcase, webtrine)
pnpm test:e2e:all                          # tous les clients • pnpm test:e2e:ui pour débugger
TEST_CUSTOMER=<client> playwright test --update-snapshots   # après un changement visuel voulu

pnpm lint                                  # ESLint
pnpm typecheck                             # tsc
pnpm convert:webp                          # conversion d'images
```

Avant d'annoncer une tâche terminée : `pnpm lint`, `pnpm typecheck`, `pnpm test`, et `pnpm test:e2e:<client>` pour
tout changement visuel. Les snapshots Playwright ne sont pas versionnés.

# Commits

Conventional commits `type(scope): description`, scope = client, composant ou module. Détails et exemples :
`docs/agents/commits.md`.
