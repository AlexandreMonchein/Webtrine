---
name: Webtrine
description: Design system multi-clients pour sites vitrines, habillé aux couleurs de chaque commerce.
colors:
  primary: "#ffffff"
  secondary: "#1E3D58"
  tertiary: "#000000"
  quaternary: "#f5a320"
  quinary: "#A855F7"
  hover: "#f5a320"
  background-1: "#E8EEF1"
  background-2: "#ffffff"
  foreground-1: "#f5a320"
  foreground-2: "#000000"
  utility-1: "#DC2626"
  utility-2: "#16A34A"
  utility-3: "#EA580C"
  utility-4: "#2563EB"
typography:
  display:
    fontFamily: "Luciole, Arial, sans-serif"
    fontSize: "clamp(2rem, 1.25rem + 2.5vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Luciole, Arial, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.5
  title:
    fontFamily: "Luciole, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: "Luciole, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Luciole, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "4px"
  field: "5px"
  md: "8px"
  lg: "16px"
  pill: "50px"
  round: "50%"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section-inline-desktop: "120px"
  section-inline-wide: "480px"
components:
  button-toggle:
    backgroundColor: "{colors.background-2}"
    textColor: "{colors.foreground-2}"
    rounded: "{rounded.pill}"
    padding: "15px 30px"
  button-cta-primary:
    backgroundColor: "{colors.quinary}"
    textColor: "{colors.tertiary}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-cta-primary-hover:
    backgroundColor: "{colors.quaternary}"
    textColor: "{colors.primary}"
  button-cta-secondary:
    backgroundColor: "{colors.quaternary}"
    textColor: "{colors.primary}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-cta-secondary-hover:
    backgroundColor: "{colors.quinary}"
    textColor: "{colors.tertiary}"
  card:
    backgroundColor: "{colors.background-2}"
    textColor: "{colors.tertiary}"
    rounded: "{rounded.lg}"
    padding: "1rem"
  input:
    textColor: "{colors.tertiary}"
    rounded: "{rounded.field}"
    padding: "10px"
  navbar:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.tertiary}"
    padding: "16px 32px"
---

# Design System: Webtrine

## Overview

**Creative North Star: "La Vitrine à habiller"**

Webtrine est un kit de vitrine que chaque commerce habille à ses couleurs. Les présentoirs (sections, cartes, boutons, formulaires, bannières) sont simples, solides et partagés par tous les clients ; la couleur, la typographie, les images et le ton appartiennent au commerce. Une pet-sitter, un laboratoire de prothèses dentaires et un salon de tatouage tournent sur les mêmes composants et doivent chacun ressembler à eux-mêmes.

L'ambiance est chaleureuse, soignée et accessible. Les formes sont arrondies (boutons pilule, cartes à coins doux), le relief est discret et ne se renforce qu'en réponse à une interaction, et le mouvement reste court. La structure est sobre et lisible pour que l'identité du client porte la page, et pour que chaque visiteur, y compris au clavier, au lecteur d'écran ou en basse vision, s'y retrouve sans effort.

Le système est piloté par des tokens : chaque composant lit des rôles. Les couleurs (`--theme-color-*`) sont remplies par chaque client dans son `config/customer/{client}/style.config.json` ; les valeurs de ce fichier sont celles de la maison Webtrine (client `webtrine`) et les autres clients les remplacent. Les tailles (`--*-font-size`) et les plans (`--z-index-*`) sont communs à tous les clients, définis une seule fois dans `src/theme/customer/default/globalStyle.css`. Effets d'agence tape-à-l'œil refusés : pas de parallaxe, pas d'animation lourde, rien qui ralentisse ou gêne la lecture.

**Key Characteristics:**
- Composants partagés, identité 100 % client via les tokens.
- Formes arrondies et chaleureuses : pilule pour les actions, 16px pour les cartes, 5px pour les champs.
- Relief doux, renforcé seulement au survol ou au focus.
- Accessibilité intégrée au composant, jamais rajoutée site par site.
- Mouvement court (0.2s à 0.3s), fondus plutôt que déplacements.

## Colors

La palette est un contrat de rôles : cinq couleurs de marque, une couleur de survol, des fonds et des textes d'accent, et quatre couleurs utilitaires. Chaque client fournit ses propres valeurs ; les rôles, eux, ne changent jamais de sens.

### Primary
- **Blanc vitrine** (`primary`) : couleur du texte posé sur les fonds sombres et les images (titres de bannière, texte des boutons d'accent au survol, liens de crédit). Blanc chez tous les clients actuels. Le commentaire du token le décrit comme « fond principal », mais l'usage réel dans les composants est celui d'une couleur de texte sur fond sombre.

### Secondary
- **Bleu marine Webtrine** (`secondary`) : couleur de marque principale, fond des barres de navigation. Chez Chill Paws c'est un brun chocolat (#562F0C), chez Labo DiPaolo un gris ardoise (#505757).
- **Or d'accent** (`quaternary`) : couleur de marque secondaire, titres de section, fond du bouton d'appel à l'action secondaire, état de survol (`hover`). Cuivre (#8C4820) chez Chill Paws, orange vif (#FF9D00) chez Labo DiPaolo.

### Tertiary
- **Violet témoin** (`quinary`) : dans les thèmes `webtrine` et `showcase`, ce violet est un marqueur temporaire servant à repérer où le rôle est utilisé, pas une couleur de marque. Il colore aujourd'hui le fond du bouton d'appel à l'action principal. Chez Chill Paws il vaut un sable clair (#F4E1C9), chez Labo DiPaolo du blanc.

### Neutral
- **Noir texte** (`tertiary`) : texte courant et contraste, bordures des champs de formulaire, anneau extérieur du focus.
- **Gris brume** (`background-1`) : fond de section alterné. Sable (#F4E1C9) chez Chill Paws.
- **Blanc carte** (`background-2`) : fond des cartes et des boutons bascule. Beige (#F2D9BB) chez Chill Paws.
- **Textes d'accent** (`foreground-1`, `foreground-2`) : `foreground-1` pour les textes ou éléments mis en avant, `foreground-2` pour le texte des boutons bascule et les éléments secondaires.

### Utility
- **Erreur** (`utility-1`), **Succès** (`utility-2`), **Alerte** (`utility-3`), **Information / lien** (`utility-4`) : réservées aux états et messages, identiques chez la plupart des clients.

### Named Rules
**The Role Not Value Rule.** Un composant ne code jamais une couleur en dur : il lit un rôle `var(--theme-color-*)`. Une couleur qui n'existe que chez un client va dans son `style.config.json`, jamais dans le CSS du composant.

**The Paired Contrast Rule.** Chaque couple fond/texte d'un composant (par exemple `background-2` + `foreground-2` du bouton bascule) doit atteindre 4.5:1 dans le thème de chaque client. Le couple est vérifié au moment où un client choisit ses valeurs : chez Chill Paws, texte blanc sur beige (#F2D9BB) ne passe pas aujourd'hui.

## Typography

**Display Font:** Luciole (repli Arial, sans-serif)
**Body Font:** Luciole (repli Arial, sans-serif)
**Label/Mono Font:** SK Modernist et SK Modernist Mono pour APT.235 ; IBM Plex Mono disponible

**Character:** Luciole est la police par défaut de tous les sites : conçue pour les personnes malvoyantes, ronde et très lisible, elle porte à elle seule la promesse d'accessibilité. Un client peut la remplacer dans son `variables.css` (APT.235 utilise SK Modernist).

### Hierarchy
- **Display** (700, fluide de 2rem à 3.75rem, interligne 1.1, approche -0.015em) : titre de la bannière hero uniquement, équilibré sur plusieurs lignes (`text-wrap: balance`).
- **Headline** (700, 3rem, interligne 1.5) : `h1` global hors bannière.
- **Title** (700, 1.5rem puis 2rem dès 1440px, interligne 1.5) : `h2` de section, avec 24px de marge interne verticale héritée du style global.
- **Body** (400, 1rem, puis 1.125rem dès 1440px et 1.5rem dès 1920px, interligne 1.5) : paragraphes et listes. Les tailles suivent des mots-clés navigateur (`medium`, `large`, `x-large`).
- **Label** (400, `--description-font-size`, 0.875rem pour tous les clients) : libellés de formulaire, aides, petites mentions.

Les tokens `--navbar-font-size`, `--subtitle-font-size`, `--text-font-size` et `--description-font-size` sont communs à tous les clients et définis dans `src/theme/customer/default/globalStyle.css` ; ils ne se règlent pas dans `style.config.json`.

### Named Rules
**The Readable First Rule.** Les titres posés sur une image gardent un interligne serré (1.1) et une ombre portée légère ; le texte courant ne descend jamais sous 1rem.

## Layout

Les pages s'empilent en sections pleine largeur, composées depuis la config JSON. Le rythme est mobile d'abord, avec les breakpoints de `src/custom-media.css` : 600px (`--bp-min-small`), 768px (`--bp-min-medium`), 1024px (`--bp-min-large`), 1440px (`--bp-min-xlarge`), 1920px (`--bp-min-wide`).

- **Marges de section** : 20px 40px sur mobile, 40px 120px dès 1024px, 40px 480px dès 1920px. Les titres de section sont centrés, à la couleur `quaternary`.
- **Espacements internes** : surtout 8px, 12px, 16px et 24px ; les gaps de grille de cartes sont à 1rem.
- **Grilles de cartes** : une colonne par défaut ; en affichage côte à côte, 2 ou 3 colonnes dès 768px et jusqu'à 4 dès 1240px, selon le nombre de cartes.
- **Bannière hero** : grille 3×3. `textPosition` place le groupe titre, sous-titres et boutons dans l'une des 9 cases, à l'intérieur d'une zone de sécurité commune (`clamp(1.5rem, 6vw, 7.5rem)` sur les côtés, `clamp(5rem, 12svh, 8rem)` en haut et en bas). Largeur du groupe : 40rem sur les côtés, 52rem dans la colonne centrale. Sous 768px le groupe est centré horizontalement mais garde sa position verticale. Hauteur minimale 100svh, ou 70svh avec `medium`.
- **Navigation** : fixe en haut, masquée au défilement vers le bas, menu burger sous 1024px.

### Named Rules
**The Shared Gutter Rule.** Toutes les variantes d'un même composant partagent la même zone de sécurité ; une position ou une variante ne crée jamais son propre décalage.

## Elevation & Depth

Le relief est doux et piloté par l'état. Les cartes reposent sur une ombre ambiante légère et la renforcent au survol ou au focus ; les boutons d'appel à l'action se soulèvent légèrement (agrandissement à 1.05 et ombre) au survol, et s'enfoncent (0.98) au clic. Aucune ombre dure ni ombre colorée.

### Shadow Vocabulary
- **Repos** (`box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1)`) : cartes et surfaces posées.
- **Survol** (`box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15)`) : bouton d'appel à l'action au survol ou au focus.
- **Survol carte** (`box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2)`) : carte au survol ou au focus.
- **Pression** (`box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1)`) : bouton enfoncé.

### Named Rules
**The State Lift Rule.** Une ombre plus marquée signale toujours une interaction (survol, focus, clic), jamais une décoration au repos.

## Shapes

Formes chaleureuses et arrondies. Les actions sont en pilule (50px) ; les cartes ont des coins doux (16px) ; les surfaces et boutons secondaires sont à 8px ; les champs de formulaire à 5px ; les images dans les cartes à 4px ; avatars, points de carrousel et pastilles sont ronds (50%). Pas de coins vifs sur les éléments interactifs.

## Components

### Buttons
Chaleureux, ronds, réactifs sans en faire trop.
- **Shape :** pilule (50px), ou arrondi (8px) en option pour les boutons d'appel à l'action.
- **Bouton bascule (`ToggleButton`) :** fond `background-2`, texte `foreground-2`, 15px 30px. Au survol ou au focus, opacité 0.8 en 0.25s. Utilisé dans la bannière et les blocs de contact ; il révèle un texte caché (téléphone, redirection).
- **Appel à l'action (`CallToAction`) :** variante principale (fond `quinary`, texte `tertiary`) et secondaire (fond `quaternary`, texte `primary`) ; au survol les deux couleurs s'échangent, le bouton grandit à 1.05 avec l'ombre de survol. Trois tailles : petit (8px 16px), moyen (12px 24px), grand (16px 32px), icône SVG optionnelle de 16px à 24px.
- **Focus :** anneau global sur tous les éléments, contour 2px `primary` décalé de 2px plus un halo 3px `tertiary`.

### Cards / Containers
- **Corner Style :** coins doux (16px).
- **Background :** `background-2`, texte `tertiary`.
- **Shadow Strategy :** ombre de repos, ombre de survol carte au survol ou au focus (voir Elevation & Depth).
- **Internal Padding :** 1rem, éléments espacés de 0.5rem ; image carrée optionnelle en tête (coins 4px).

### Inputs / Fields
- **Style :** bordure 1px `tertiary`, coins 5px, 10px de marge interne, texte à `--text-font-size`. Zones de texte de 200px minimum, redimensionnables verticalement.
- **Labels :** toujours visibles au-dessus du champ, à `--description-font-size`, espacés de 6px du champ.
- **Focus :** anneau de focus global.

### Navigation
- **Style :** barre fixe au fond `secondary`, 16px 32px, fine bordure basse blanche à 30 %. Elle glisse hors de l'écran au défilement vers le bas et revient au défilement vers le haut (0.5s).
- **Mobile :** menu burger sous 1024px ; logo masqué sous 768px.
- **Mode sombre :** le bouton existe (`darkMode`, attribut `data-theme`), mais aucun token sombre n'est encore lu ; le mode sombre n'est pas encore supporté.

### Description (`Description`)
Section texte et image, le cœur des pages de contenu. Sous 1024px, l'image et le texte s'empilent (`isTextBefore` met le texte en premier). Dès 1024px, l'image flotte à gauche (à droite avec `isReversed`) et le texte l'habille ; avec `isCentered`, image et texte sont côte à côte, centrés verticalement, sans habillage. L'image (26rem maximum, coins 24px) est toujours alignée sur le bord du texte, séparée par un seul écart `clamp(1.5rem, 3vw, 3rem)`. Les paragraphes sont espacés de 1rem, le bouton de 1.5rem et aligné sur le texte. La section est limitée à 72rem de large ; un texte sans image prend toute cette largeur. Les légendes d'image sont des `figcaption`.

### Bannière hero (`Banner`)
Le présentoir principal de chaque site. Image plein cadre avec sources portrait et paysage, voile noir optionnel à 40 % (`mask`), groupe titre, sous-titres et boutons placé par `textPosition` (voir Layout). Titre en Display, sous-titres en gras (700) à `clamp(1.25rem, 1rem + 0.5vw, 1.5rem)`, pour rester du « grand texte » WCAG (3:1) sur les photos, ombre de texte légère. Les boutons se placent sous le texte ; avec `splitContact` (bannière de fin de page, au-dessus du footer), texte et boutons sont côte à côte dès 1024px : le texte garde sa position, les boutons empilés prennent le côté opposé. Carrousel optionnel (`multi`) : fondu de 1s entre les images (coupé si l'utilisateur réduit les animations), points de 12px dans une zone cliquable de 32px. Fond sombre (#1a1a1a) pendant le chargement de l'image, pour que le texte clair reste lisible.

## Do's and Don'ts

### Do:
- **Do** lire chaque couleur depuis un rôle `var(--theme-color-*)` et chaque taille de texte depuis `--*-font-size` quand le token existe.
- **Do** garder les actions en pilule (50px) et les cartes à 16px, pour que tous les clients partagent la même silhouette chaleureuse.
- **Do** réserver les ombres plus marquées au survol, au focus et au clic.
- **Do** vérifier chaque couple fond/texte à 4.5:1 dans le thème du client avant de livrer.
- **Do** garder les transitions entre 0.2s et 0.3s, et couper les fondus quand l'utilisateur demande moins d'animations.
- **Do** placer les variantes d'un composant dans une seule zone de sécurité partagée.

### Don't:
- **Don't** ajouter de parallaxe, d'animation lourde ou d'effet tape-à-l'œil qui ralentit ou gêne la lecture.
- **Don't** coder une couleur de client en dur dans le CSS d'un composant.
- **Don't** utiliser le violet `quinary` des thèmes `webtrine` et `showcase` comme couleur de marque : c'est un marqueur temporaire.
- **Don't** activer le mode sombre dans la config d'un client tant qu'il n'a pas de tokens sombres.
- **Don't** utiliser des ombres dures ou colorées, ni de coins vifs sur un élément interactif.
- **Don't** descendre le texte courant sous 1rem.
