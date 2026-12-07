# Banner Component

## Aperçu

Composant de bannière hero avec image(s) de fond et texte positionnable. Supporte le carrousel multi-images, les boutons de contact, et plusieurs positions de texte.

## Fonctionnalités

- 🖼️ **Images multiples** : Support du carrousel avec changement automatique et manuel
- 📍 **Positionnement flexible** : 9 positions pour le texte (top-left, center, bottom-right, etc.)
- 🎨 **Hauteur variable** : Mode `medium` pour bannières moins hautes
- 🎭 **Masque d'image** : Overlay optionnel pour améliorer la lisibilité du texte
- 🔘 **Boutons de contact** : Support de boutons d'action intégrés (redirect, toggle), sous le texte par défaut
- ↔️ **Texte et boutons côte à côte** : `splitContact` place le texte d'un côté et les boutons de l'autre (dès 1024px), par exemple pour la bannière au-dessus du footer
- ♿ **Accessibilité** : Support clavier pour les sélecteurs de carousel, rôles ARIA

## Configuration JSON

### Bannière simple

```json
{
  "type": "banner",
  "features": {
    "multi": false,
    "medium": true,
    "mask": true
  },
  "title": "Bienvenue chez Webtrine",
  "subTitle": "Création de sites web sur mesure",
  "images": [
    { "name": "hero-home" }
  ],
  "textPosition": "center-right"
}
```

### Carrousel multi-images

```json
{
  "type": "banner",
  "features": {
    "multi": true,
    "medium": false,
    "mask": true
  },
  "title": "Notre Portfolio",
  "images": [
    { "name": "project-1" },
    { "name": "project-2" },
    { "name": "project-3" }
  ],
  "textPosition": "center"
}
```

### Avec boutons de contact

```json
{
  "type": "banner",
  "features": {
    "multi": false,
    "medium": true,
    "mask": true
  },
  "title": "Contactez-nous",
  "images": [{ "name": "contact-hero" }],
  "textPosition": "bottom-left",
  "contact": [
    {
      "type": "redirect",
      "displayedText": "Nous contacter",
      "hiddenText": "contact"
    }
  ]
}
```

### Texte et boutons côte à côte (bannière de fin de page)

```json
{
  "type": "banner",
  "features": {
    "medium": true,
    "splitContact": true
  },
  "title": "Contactez-nous pour plus de renseignements",
  "images": [{ "name": "contact-hero" }],
  "textPosition": "center-left",
  "contact": [
    {
      "type": "redirect",
      "displayedText": "Aller au formulaire de contact",
      "hiddenText": "contact"
    },
    {
      "type": "call",
      "displayedText": "Nous appeler",
      "hiddenText": "04 00 00 00 00"
    }
  ]
}
```

Le texte garde la position choisie (`textPosition`) ; les boutons, empilés, prennent le côté opposé. Avec une position centrale, texte et boutons sont centrés ensemble. Sous 1024px, les boutons repassent sous le texte.

### Avec copyright d'image

```json
{
  "type": "banner",
  "features": { "multi": false, "medium": false, "mask": true },
  "title": "Bienvenue",
  "images": [
    {
      "name": "photographer-image",
      "copyright": {
        "title": "Photo par John Doe",
        "url": "https://unsplash.com/@johndoe"
      }
    }
  ],
  "textPosition": "center"
}
```

## Navigation au clavier

Les sélecteurs de carousel supportent la navigation au clavier :

- **Enter** : Sélectionner une image
- **Space** : Sélectionner une image
- **Tab** : Naviguer entre les sélecteurs

## Comportement du carrousel

Quand `features.multi = true` :

1. Changement automatique toutes les 5000ms (intervalle fixe, non configurable pour ce composant)
2. Sélecteurs manuels cliquables en bas de la bannière
3. Support du clavier (Enter/Space sur les sélecteurs)

## Accessibilité

- ✅ Balises sémantiques
- ✅ Navigation clavier complète
- ✅ Attributs ARIA appropriés
- ✅ Sélecteurs avec `aria-label` descriptif
