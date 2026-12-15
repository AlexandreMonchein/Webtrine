# Code style guidelines

## 📝 Linting & Formatting

### ESLint Configuration

- **Config**: Flat config moderne dans `eslint.config.mjs`
- **Extends**: Base config, import sorting, TypeScript, React, Prettier
- **Plugins**: @stylistic, simple-import-sort, react-hooks, jsx-a11y, storybook
- **Structure modulaire**: Configs séparées dans `/config/eslint/`
  - `base.config.mjs`: Règles de base
  - `import.config.mjs`: Tri des imports
  - `configFiles.config.mjs`: Règles pour les fichiers de config

### Prettier Configuration

- **Config**: `prettierrc.json`
- **Règles**: Indentation 2 espaces, single quotes, trailing commas

### StyleLint Configuration

- **Config**: Package.json
- **Scope**: CSS et styled-components

## 🎨 Code Style Rules

### Règles Générales

- Le code doit être implémenté avec un impact minimal et des changements minimaux sur la base de code existante
- **Important**: Ne jamais générer de fichier "README.md" ou autre documentation à moins d'une demande explicite
- Le code doit être implémenté de la manière la plus simple possible, sans sacrifier la clarté ou la fonctionnalité
- Utiliser TypeScript pour les nouveaux composants et utilitaires
- Privilégier les composants fonctionnels avec hooks

### Conventions de Nommage

- **Composants React**: camelCase avec suffixe `.component.{tsx,jsx}`
  - Exemples: `classicNavbar.component.tsx`, `banner.component.tsx`
- **CSS Modules**: camelCase avec suffixe `.module.css`
  - Exemples: `banner.module.css`, `classicNavbar.module.css`
- **Utilitaires**: camelCase avec suffixe `.utils.{ts,js}`
  - Exemples: `customer.utils.js`, `analytics.utils.js`, `scrollToTop.utils.js`
- **Hooks React**: camelCase avec préfixe `use` et suffixe `.{ts,js}`
  - Exemples: `useAnalytics.js`
- **Stories Storybook**: camelCase avec suffixe `.stories.{tsx,jsx}`
  - Exemples: `banner.component.stories.tsx`
- **Styled Components** (legacy): camelCase avec suffixe `.styled.{ts,js}`
  - Exemples: `banner.styled.ts` (à migrer vers CSS Modules)
- **Redux**:
  - Actions: camelCase avec suffixe `.action.ts` (`state.action.ts`)
  - Reducers: camelCase avec suffixe `.reducer.ts` (`state.reducer.ts`)
  - Selectors: camelCase avec suffixe `.selector.ts` (`state.selector.ts`)
- **Types TypeScript**: camelCase avec suffixe `.types.ts`
- **Tests**:
  - Intégration: `.int.{ts,tsx}` dans dossiers `__tests__`
  - Unitaires: `.spec.{ts,tsx}` dans dossiers `__tests__`
- **Configuration**:
  - JSON: `config.json`, `style.config.json`
  - JS/TS: `{name}.config.{js,ts,mjs}`
- **Assets**:
  - Icônes SVG: `.component.tsx` dans `apps/webtrine/src/assets/icons/`
  - Images client: dans `apps/webtrine/public/assets/{CUSTOMER}/`
  - **Images Banner Responsive**: 5 variantes requises (srcSet + image de secours)
    - `{nom}_540x816.webp` (mobile portrait)
    - `{nom}_1024x1366.webp` (tablette portrait)
    - `{nom}_1920x1080.webp` (desktop)
    - `{nom}_2560x1440.webp` (grand écran)
    - `{nom}_540x1170.webp` (image de secours `<img src>`)
    - Le composant Banner génère automatiquement les `srcSet` avec ces suffixes

### Structure des Imports

Les imports doivent être automatiquement triés par `simple-import-sort` :

1. Imports React
2. Imports externes (node_modules)
3. Imports internes absolus
4. Imports relatifs
5. Imports de types

### Organisation des Composants

**Nouveau pattern (CSS Modules)** :
```
apps/webtrine/src/design-system/
  ├── components/        # Composants réutilisables
  │   ├── banner/
  │   │   ├── banner.component.tsx
  │   │   ├── banner.module.css
  │   │   ├── banner.types.ts
  │   │   ├── banner.stories.tsx
  │   │   └── __tests__/
  │   │       └── banner.component.spec.tsx
  │   └── ...
  ├── navbars/          # Barres de navigation
  ├── footers/          # Pieds de page
  ├── buttons/          # Boutons réutilisables
  ├── error/            # Pages d'erreur
  └── utils/            # Composants utilitaires (displayers, etc.)
```

**Legacy pattern (Styled Components - à migrer)** :
```
apps/webtrine/src/design-system/
  ├── components/        # Composants réutilisables
  │   ├── banner/
  │   │   ├── banner.component.tsx
  │   │   ├── banner.styled.ts      ← À remplacer par .module.css
  │   │   └── banner.stories.tsx
  │   └── ...
```

### CSS Modules Best Practices

- **Import** : `import styles from './component.module.css'`
- **Usage** : `<div className={styles.myClass}>`
- **Conditionnels** : Utiliser la librairie `classnames`
  ```tsx
  <div className={classNames(styles.root, {
    [styles.active]: isActive,
    [styles.disabled]: disabled
  })}>
  ```
- **CSS Nesting (OBLIGATOIRE)** : Imbriquer TOUS les sélecteurs dans la classe principale
  ```css
  /* ✅ BON - Structure imbriquée */
  .description {
    width: 100%;

    a {
      color: blue;

      &:hover,
      &:focus {
        color: red;
      }
    }
  }

  /* ❌ MAUVAIS - Sélecteurs séparés */
  .description { width: 100%; }
  .description a { color: blue; }
  .description a:hover { color: red; }
  ```
- **Variables CSS** : Utiliser les variables de `style.config.json`
  ```css
  .title {
    color: var(--dark-blue);
    font-size: var(--subtitle-font-size);
  }
  ```
- **Custom Media Queries** : Utiliser les breakpoints définis dans `apps/webtrine/src/custom-media.css`
  ```css
  @media (--bp-min-medium) {
    .container { padding: 2rem; }
  }
  ```
  - `--bp-min-medium` (768px+) - Tablette
  - `--bp-min-large` (1024px+) - Desktop
  - `--bp-min-xlarge` (1440px+) - Large Desktop
  - Documentation complète : `docs/CUSTOM_MEDIA_QUERIES.md`

### Styled Components Best Practices (Legacy)

⚠️ **Pour les composants existants seulement - à migrer progressivement**

- Utiliser les variables CSS définies dans `style.config.json`
- Accéder aux variables via `var(--variable-name)`
- Utiliser les breakpoints définis (`bp.min()`, `bp.max()`)
- Créer des fichiers `.styled.ts` séparés pour les styles

### TypeScript Guidelines

- Typer tous les props des composants
- Utiliser des interfaces pour les objets complexes
- Éviter `any`, préférer `unknown` si nécessaire
- Typer les retours de fonctions explicitement

