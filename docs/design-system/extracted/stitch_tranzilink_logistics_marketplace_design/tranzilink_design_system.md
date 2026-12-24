---
name: "TranziLink — Maritime & Freight Marketplace"
description: "Système de design lumineux et structuré pour TranziLink, inspiré par l'énergie commerciale d'Amazon et la vivacité de Snap, sans aucun noir pur."
---

## Overview

TranziLink connecte les e-commerçants d'Afrique de l'Ouest (Mauritanie, Sénégal) avec des transitaires vérifiés. L'interface allie la clarté opérationnelle d'un tableau de bord logistique à l'énergie immédiate d'une marketplace vivante.

- **Personnalité de marque :** Fiable, transparent, rapide et ancré dans le réel du fret (conteneurs, corridors maritimes et routiers, dédouanement, fret aérien).
- **Style visuel :** **Modern Marketplace Clarity** — surfaces très lumineuses, cartes blanches arrondies avec ombres douces teintées ardoise, barre de navigation flottante en pilule inspirée des meilleurs SaaS web, et visuels de suivi mobile épurés.
- **Règle d'or chromatique :** **Zéro noir pur (`#000000`)**. Toute la structure sombre repose sur un bleu-ardoise maritime profond (`#16324A`), dynamisé par l'orange Amazon (`#FF9900` / `#C85A00`) et le jaune vif Snap (`#FFFC00` / `#FFE24C`).

### Do's and Don'ts

- **DO** utiliser le bleu-ardoise maritime (`#16324A`) pour les titres, textes principaux et barres de navigation pilules.
- **DO** réserver le jaune Snap (`#FFFC00` / `#FFE24C`) aux CTA haute visibilité, badges de vérification et indicateurs d'action rapide, toujours avec un texte `#16324A`.
- **DO** utiliser l'orange Amazon (`#FF9900` / `#C85A00`) pour les étapes de transit actives, les colis/conteneurs et les alertes de délai.
- **DON'T** utiliser de noir pur (`#000000`, `#0D0E10`, `#111111`), ni de dégradés violet→rose, ni de glassmorphism flou sur fond sombre.
- **DON'T** ajouter d'icônes décoratives (sparkles, étoiles) ou de copies génériques de startup Silicon Valley.

## Colors

La palette évite strictement le noir. Elle associe un **Bleu Maritime** (`#16324A`) pour l'autorité et la lisibilité en plein soleil sur mobile, un **Orange Amazon** (`#FF9900` / `#C85A00`) pour l'action logistique et les colis, et un **Jaune Snap** (`#FFFC00` / `#FFE24C`) pour l'impulsion marketplace et les boutons d'action principaux.

```yaml
colors:
  primary: "#16324A"
  on-primary: "#FFFFFF"
  primary-container: "#E8F2FF"
  on-primary-container: "#16324A"
  secondary: "#B45000"
  on-secondary: "#FFFFFF"
  secondary-container: "#FFEEE0"
  on-secondary-container: "#693C00"
  amazon-orange: "#FF9900"
  on-amazon-orange: "#16324A"
  snap-yellow: "#FFFC00"
  on-snap-yellow: "#16324A"
  snap-soft: "#FFF59D"
  on-snap-soft: "#16324A"
  surface: "#F6F8FA"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#EFF3F6"
  surface-container: "#E4EBF0"
  surface-container-high: "#D8E2EA"
  on-surface: "#16324A"
  on-surface-variant: "#47617B"
  outline: "#60748B"
  outline-variant: "#D0DCE6"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#93000A"
```

## Typography

Système typographique technique à haute lisibilité sur écran mobile en extérieur : **Red Hat Text** pour les titres et l'impact, **Instrument Sans** pour les interfaces et tableaux comparatifs, et **Red Hat Mono** pour les numéros de suivi, poids, volumes (CBM) et tarifs (MRU / FCFA).

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Text"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 54px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Red Hat Text"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.4px
  headline-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Red Hat Text"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Red Hat Text"
    fontSize: 18px
    fontWeight: 600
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
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Grille fluide sur mobile (`390px`, marges `16px`, gouttières `12px`) et grille fixe centrée sur desktop (`max-w-7xl` / `1240px`, 12 colonnes, gouttières `24px`). L'échelle d'espacement suit un pas strict de `4px` / `8px` pour que les cartes de transitaires, tableaux de tarifs et chronologies de suivi restent parfaitement alignés.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 56px
  page-margin: 20px
```

## Elevation & Depth

Hiérarchie par couches tonales et ombres ambiantes très douces teintées bleu-ardoise (`rgba(22, 50, 74, 0.08)`), jamais d'ombres noires dures. Le fond de page reste `#F6F8FA` tandis que les cartes actives s'élèvent en `#FFFFFF` avec une bordure subtile `#D0DCE6`. Les barres flottantes (navigation desktop en pilule, dock mobile) utilisent une élévation douce sans flou excessif.

## Shapes

Formes accueillantes et lisibles inspirées des deux références : boutons en pilule (`full`), cartes de fret généreusement arrondies (`xl: 20px` à `24px`), et champs de recherche compacts (`lg: 14px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 14px
  lg: 18px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transitions rapides et nettes adaptées aux réseaux mobiles ouest-africains (aucune animation bloquante, zéro boucle décorative).

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Ton :** Direct, concret, orienté terrain. On parle de *conteneurs 20/40 pieds*, *groupage maritime*, *fret aérien*, *dédouanement Port de Nouakchott / Port de Dakar*, *délais estimés* et *tarifs affichés en MRU ou FCFA*.
- **Casse :** Casse de phrase (*Sentence case*) partout pour une lecture rapide.
- **Actions :** Verbes d'action précis (*Comparer les transitaires*, *Demander un devis*, *Suivre la cargaison*, *Publier un tarif*).
- **Chiffres :** Toujours en `tabular-nums` et police monospace pour les montants, poids (kg) et volumes (m³).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
