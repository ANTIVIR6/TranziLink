---
name: "TranziLink — Système de Design Officiel"
description: "Système de design officiel de TranziLink : marketplace logistique africaine (Transitaire & GP) inspirée d'Alibaba.com, à l'identité Orange vif, Blanc et Bleu marine profond."
---

## Overview

TranziLink est une marketplace logistique africaine et internationale qui connecte les importateurs, e-commerçants, particuliers et membres de la diaspora avec des transitaires et des opérateurs de groupage de colis (GP) vérifiés.

Le système de design incarne un style **Corporate / Modern** à forte autorité commerciale :
- **Confiance et rigueur opérationnelle** : surfaces blanches épurées, hiérarchie typographique nette en bleu marine profond (`#0A224E`) et séparation stricte entre informations déclarées, preuves fournies et statuts vérifiés.
- **Énergie commerciale et rapidité** : orange vif (`#FF6B00`) issu du logo officiel pour les appels à l'action, les repères de mouvement et les accents de marque, avec un orange foncé (`#C85300`) garantissant le contraste WCAG AA pour les boutons et états actifs.
- **Architecture duale sans confusion** : les deux univers — **Transitaire** (import e-commerce Alibaba, AliExpress, Temu, SHEIN, Amazon, Shopify) et **GP — Groupage de Colis** (corridors diaspora ↔ Afrique avec découverte géographique) — partagent la même grammaire visuelle tout en conservant des parcours et cartes distincts.
- **Mobile-first, PWA & multilingue** : conçu simultanément pour iPhone, Android, tablette et ordinateur, avec support natif du français, de l'anglais et de l'arabe en mode `dir="rtl"`.

## Colors

La palette officielle s'articule autour de l'orange vif, du blanc et du bleu marine profond du logo TranziLink. L'ancien jaune est strictement banni. Les couleurs sémantiques (vert, rouge, bleu) sont réservées aux statuts opérationnels, validations et alertes.

```yaml
colors:
  brand-orange: "#FF6B00"
  brand-orange-dark: "#C85300"
  brand-navy: "#0A224E"
  primary-90: "#FFDBCC"
  primary-95: "#FFEDE6"
  secondary-90: "#D9E2FF"
  secondary-95: "#EEF0FF"
  light:
    primary: "#B84800"
    on-primary: "#FFFFFF"
    primary-container: "#FFEDE6"
    on-primary-container: "#561F00"
    secondary: "#0A224E"
    on-secondary: "#FFFFFF"
    secondary-container: "#EEF0FF"
    on-secondary-container: "#001945"
    surface: "#FFFFFF"
    surface-container-low: "#F8FAFC"
    surface-container: "#F1F5F9"
    surface-container-high: "#E2E8F0"
    on-surface: "#0A224E"
    on-surface-variant: "#475569"
    outline: "#64748B"
    outline-variant: "#CBD5E1"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#003916"
  error: "#DC2626"
  on-error: "#FFFFFF"
  error-container: "#FEE2E2"
  on-error-container: "#690005"
  info: "#1D4ED8"
  on-info: "#FFFFFF"
  info-container: "#DBEAFE"
  on-info-container: "#00174B"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#451A03"
  dark:
    primary: "#FF8C52"
    on-primary: "#351000"
    primary-container: "#7A3000"
    on-primary-container: "#FFDBCC"
    secondary: "#B2C6FB"
    on-secondary: "#001945"
    secondary-container: "#1A2F5B"
    on-secondary-container: "#D9E2FF"
    surface: "#0B1324"
    surface-container-low: "#111C33"
    surface-container: "#172542"
    surface-container-high: "#213256"
    on-surface: "#F1F5F9"
    on-surface-variant: "#94A3B8"
    outline: "#64748B"
    outline-variant: "#334155"
```

## Typography

La typographie associe **Mulish** pour les titres (caractère géométrique affirmé, lisible en français et anglais), **Instrument Sans** pour le corps de texte et les interfaces (excellente lisibilité sur mobile) et **Spline Sans Mono** pour les identifiants de suivi, montants tabulaires, devises (`MRU`, `XOF`, `EUR`, `USD`) et poids/volumes. Les textes arabes utilisent la pile système sans-serif RTL adaptée avec `dir="rtl"`.

```yaml
typography:
  display-lg:
    fontFamily: "Mulish"
    fontSize: 48px
    fontWeight: 800
    lineHeight: 56px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Mulish"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Mulish"
    fontSize: 36px
    fontWeight: 800
    lineHeight: 44px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Mulish"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Mulish"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Mulish"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Mulish"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

La mise en page repose sur une grille fluide 4 colonnes sur mobile (`< 640px`), 8 colonnes sur tablette (`640px–1023px`) et une grille fixe centrée 12 colonnes (`max-w-7xl`, `1280px`) sur ordinateur, avec une échelle d'espacement stricte basée sur un pas de `4px` / `8px`.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

TranziLink privilégie une hiérarchie par **couches tonales** (`surface` → `surface-container-low` → `surface-container`) et **bordures nettes à faible contraste** (`outline-variant`), complétées par des ombres ambiantes discrètes teintées de bleu marine (`rgba(10, 34, 78, 0.06)`) uniquement pour les barres de recherche flottantes, modales, menus déroulants et fiches glissantes sur carte.

## Shapes

Les rayons d'angle reflètent la précision logistique : suffisamment adoucis pour la modernité mobile, jamais excessivement mous. Les boutons d'action principaux et barres de recherche utilisent `rounded-xl` (`12px`) ou `rounded-full` pour les pilules de filtre et badges.

```yaml
rounded:
  xs: 4px
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Le motion design exprime le transit international : fluide, rapide et directionnel. Toutes les animations respectent `@media (prefers-reduced-motion: reduce)` et n'animent que `transform` et `opacity` pour préserver la fluidité sur smartphone et connexion lente.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 1)
  card-hover:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 1)
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 1, 1)
  transit-flow:
    duration: 3200ms
    delay: 0ms
    timingFunction: linear
```

## Voice & Content Strategy

- **Ton** : Direct, commercial, humain et rassurant. Adapté aux importateurs africains, e-commerçants et membres de la diaspora. Éviter les formules creuses (« Révolutionnez », « Solutions innovatives »).
- **Casse** : Phrase normale (*Sentence case*) pour les titres, boutons et étiquettes.
- **Terminologie stricte** : Toujours distinguer **Transitaire** (import de marchandises et e-commerce) et **GP — Groupage de Colis** (envoi et réception de colis entre particuliers/diaspora). Ne jamais présenter TranziLink comme un tiers de paiement ou garant financier en V1 ; indiquer explicitement les preuves déclarées par les parties. Ne jamais afficher de bouton WhatsApp ou téléphone public pour contourner la messagerie interne.
- **Actions orientées résultat** : « Trouver un transitaire », « Envoyer un colis avec un GP », « Demander un devis », « Contacter sur TranziLink », « Confirmer la réception ».

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
