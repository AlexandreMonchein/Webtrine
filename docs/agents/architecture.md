# Custom notes

## 🎯 Important Development Context

### Multi-Client Development

- **Client par défaut**: `showcase` si `VITE_CUSTOMER` n'est pas défini
- **Changement de client**: Utiliser le préfixe `VITE_CUSTOMER=` pour toutes les commandes
- **Gestion des assets**: Assets spécifiques au client automatiquement copiés via plugin Vite
- **Configuration**: Chaque client a sa propre structure de config complète
- **Isolation**: Les builds sont complètement isolés par client dans `apps/webtrine/build/{CUSTOMER}/`

### Architecture des Templates

Le système de templates est le cœur de l'application :

1. **Chargement de config**: Au démarrage, `index.tsx` charge `config.{lang}.json` (repli sur `config.fr.json`) et `style.config.json`
2. **Store Redux**: Config stockée dans Redux pour accès global
3. **Rendering dynamique**: `App.tsx` itère sur les templates et les rend dynamiquement
4. **Types de templates**:
   - `navbars`: Barres de navigation (classicNavbar, etc.)
   - `footers`: Pieds de page (bigLogosFooter, classicFooter)
   - `banner`: Bannières principales
   - `cards`: Listes de cartes
   - `description`: Sections de description
   - `contact`: Formulaires de contact
   - `gallery`: Galeries d'images
   - `legals`: Mentions légales
   - `multiDescriptions`: Descriptions multiples avec navigation

### Système d'Icônes

- **Localisation**: `apps/webtrine/src/assets/icons/`
- **Format**: Composants React SVG (`.component.tsx`)
- **Chargement**: Import dynamique via `import.meta.glob`
- **Usage**: Référencé par nom dans les configs (ex: `"logo_chillpaws_color_2"`)

### Internationalisation (i18n)

- **Framework**: i18next avec détection automatique de langue
- **Structure**: `apps/webtrine/lang/customer/{CUSTOMER}/{lang}.json`
- **Langues supportées**: fr (défaut), en, et autres selon le client
- **Fallback**: Toujours français (`fr`) par défaut
- **Chargement**: Dynamique selon le client via `resourcesToBackend`

### Responsive Design

- **Breakpoints**: Définis dans `breakpointDef.js` et utilisés via `breakpoint.js`
- **Helper**: `bp.min()` et `bp.max()` pour les media queries
- **Noms**: Basés sur `breakpointNames` (ex: mobile, tablet, desktop)
- **Styled Components**: Intégration native des breakpoints

### Redux Store

**Structure**:
- `state.action.ts`: Actions pour mettre à jour la config
- `state.reducer.ts`: Reducer principal
- `state.selector.ts`: Selectors pour accéder aux données
  - `getClient()`: Infos client
  - `getStyle()`: Variables de style
  - `getTemplates()`: Liste des templates
  - `getRoutes()`: Routes de l'application

### Analytics

- **Google Analytics**: Intégration via `initializeGA()`
- **Google Tag Manager**: Intégration via `initializeGTM()`
- **Hook personnalisé**: `useAnalytics()` pour tracking
- **Configuration**: Tracking ID dans les `config.{lang}.json` du client

### Performance

- **Images**: Conversion automatique en WebP avec compression
- **Code splitting**: Import dynamique des templates
- **Lazy loading**: Chargement différé des composants lourds
- **Build optimisé**: Vite avec minification Oxc
- **Console logs**: Supprimés en production

### Points d'Attention Communs

- **Assets manquants**: Vérifier que tous les assets du client existent avant le build
- **Config JSON**: Valider la structure avant de commit (typage strict)
- **Traductions**: Toutes les clés doivent exister dans toutes les langues
- **Styled Components**: Utiliser les variables CSS définies dans `style.config.json`
- **Import dynamique**: Bien mocker les `import.meta.glob` dans les tests
- **Routes**: Les routes sont générées dynamiquement depuis la config

### Structure du Workspace

```
apps/webtrine/          # Note: config/eslint/ et eslint.config.mjs (partagés) vivent
│                        # à la racine du repo, pas ici — voir "Monorepo Layout"
├── config/
│   └── customer/           # Configurations par client
│       ├── chillpaws/
│       │   ├── config.fr.json   (+ config.en.json…)
│       │   └── style.config.json
│       ├── dipaolo/
│       ├── showcase/
│       └── webtrine/
│
├── lang/
│   └── customer/          # Traductions par client
│       ├── chillpaws/
│       │   ├── fr.json
│       │   └── en.json
│       └── ...
│
├── public/
│   ├── assets/            # Assets statiques par client
│   │   ├── chillpaws/
│   │   ├── dipaolo/
│   │   ├── showcase/
│   │   └── webtrine/
│   └── robots.txt
│
├── src/
│   ├── assets/
│   │   └── icons/         # Icônes SVG en composants React
│   │
│   ├── design-system/     # Système de design réutilisable
│   │   ├── buttons/
│   │   ├── components/    # Composants réutilisables
│   │   ├── error/
│   │   ├── footers/
│   │   ├── navbars/
│   │   └── utils/
│   │
│   ├── hooks/             # React hooks personnalisés
│   │
│   ├── store/             # Redux store
│   │   ├── index.js
│   │   ├── state.action.ts
│   │   ├── state.reducer.ts
│   │   └── state.selector.ts
│   │
│   ├── theme/             # Thèmes par client
│   │   ├── customer/
│   │   │   ├── chillpaws/
│   │   │   ├── default/
│   │   │   ├── dipaolo/
│   │   │   └── webtrine/
│   │   └── font/
│   │
│   ├── utils/             # Utilitaires
│   │
│   ├── App.tsx            # Composant principal
│   ├── index.tsx          # Point d'entrée
│   ├── customer.utils.js  # Utilitaires client
│   ├── i18n.js            # Configuration i18n
│   └── breakpoint.js      # Helpers responsive
│
├── build/                 # Builds de production par client
│   ├── chillpaws/
│   ├── dipaolo/
│   ├── showcase/
│   └── webtrine/
│
├── scripts/
│   ├── build.sh           # Script de build avec confirmation
│   ├── serve.sh           # Script pour servir un build
│   └── convert-to-webp.js # Conversion d'images
│
├── storybook-static/      # Build Storybook
│
├── vite.config.js         # Configuration Vite avec plugins
├── vitest.component.config.ts
└── package.json
```

### Ressources de Documentation

- **Commandes**: Voir section "Build and test commands"
- **Architecture**: Voir section "Multi-Tenant Architecture"
- **Design System**: Documentation Storybook (pnpm dev:storybook)
- **Composants**: Stories dans `apps/webtrine/src/design-system/**/**.stories.tsx`

### Workflows Courants

#### Ajouter un Nouveau Client

1. Créer la structure dans `apps/webtrine/config/customer/{CLIENT}/`
2. Créer les traductions dans `apps/webtrine/lang/customer/{CLIENT}/`
3. Créer le thème dans `apps/webtrine/src/theme/customer/{CLIENT}/` (optionnel)
4. Ajouter les assets dans `apps/webtrine/public/assets/{CLIENT}/`
5. Tester avec `VITE_CUSTOMER={CLIENT} pnpm dev`
6. Builder avec `VITE_CUSTOMER={CLIENT} pnpm build`

#### Ajouter un Nouveau Template

1. Utiliser le skill `component-creation` (6 fichiers : composant, CSS Module, types, story, docs, tests)
2. Ajouter le template dans les `config.{lang}.json` du client
3. Tester dans Storybook et en développement

#### Modifier un Style Global

1. Éditer `apps/webtrine/config/customer/{CLIENT}/style.config.json`
2. Les variables CSS sont automatiquement injectées
3. Utiliser via `var(--nom-variable)` dans les CSS Modules (ou les styled-components legacy)

#### Débugger un Problème de Build

1. Vérifier que `VITE_CUSTOMER` est bien défini
2. Vérifier que tous les assets existent pour le client
3. Vérifier la structure des `config.{lang}.json`
4. Vérifier les traductions (toutes les clés)
5. Consulter les erreurs dans la console Vite
