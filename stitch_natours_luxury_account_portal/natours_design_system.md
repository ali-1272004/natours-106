---
name: "Natours — Atelier Expedition Account"
description: "A refined, dark-mode editorial design system for Natours, pairing deep blue-green charcoal surfaces, warm ivory typography, muted sage details, and restrained antique-gold accents."
---

## Overview

Natours embodies quiet luxury for discerning adventure travelers. The interface feels like a private expedition dossier: calm, spacious, and editorial rather than utilitarian or loud. Deep blue-green charcoal surfaces ground the experience, warm ivory serif headlines lend literary gravitas, muted sage tones organize secondary navigation and metadata, and restrained antique-gold accents mark primary actions and active states.

The design style blends **Editorial Minimalism** with **Tonal Layering**: thin, low-contrast hairline borders, generous breathing room, and subtle surface shifts create hierarchy without heavy shadows or decorative clutter.

## Colors

The palette is anchored in Natours' deep blue-green slate (`#222E34` main canvas, `#172329` deep surface, `#1B272D` panel surface, `#2C3A40` raised surface) paired with warm ivory (`#F3F2ED`) for primary text, muted sage (`#B5C0BC`) for secondary copy, primary/deep teal (`#3F8C7E` / `#2D6E62`) for primary actions and active states, light teal (`#65AA9A`) for hover highlights, and warm gold (`#C9AD7A`) for refined accents.

- **Primary (Teal `#3F8C7E` / `#2D6E62`):** Primary actions, active navigation states, and focus indicators.
- **Secondary (Light Teal `#65AA9A` & Warm Gold `#C9AD7A`):** Hover highlights, icons, and restrained decorative accents.
- **Surface & Containers:** Layered slate-charcoals (`#152026`, `#172329`, `#1B272D`, `#222E34`, `#2C3A40`) with thin ivory borders.

```yaml
colors:
  primary-teal: "#3F8C7E"
  light-teal: "#65AA9A"
  deep-teal: "#2D6E62"
  burgundy-accent: "#93444C"
  warm-gold: "#C9AD7A"
  ivory: "#F3F2ED"
  muted-sage: "#B5C0BC"
  light:
    primary: "#2D6E62"
    on-primary: "#FFFFFF"
    primary-container: "#3F8C7E"
    on-primary-container: "#161616"
    secondary: "#4A6459"
    on-secondary: "#FFFFFF"
    secondary-container: "#C9E6D8"
    on-secondary-container: "#4E685D"
    tertiary: "#755A26"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFEED8"
    on-tertiary-container: "#422D00"
    error: "#93444C"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F3F2ED"
    on-background: "#172329"
    surface: "#F3F2ED"
    surface-dim: "#D6DFDA"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#ECEBE5"
    surface-container: "#E5E4DD"
    surface-container-high: "#DEDCD4"
    surface-container-highest: "#D6D4CC"
    on-surface: "#172329"
    surface-variant: "#D6DFDA"
    on-surface-variant: "#2C3A40"
    outline: "#6E7B77"
    outline-variant: "#BDC8C4"
  dark:
    primary: "#2D6E62"
    on-primary: "#F3F2ED"
    primary-container: "#3F8C7E"
    on-primary-container: "#171616"
    secondary: "#65AA9A"
    on-secondary: "#172329"
    secondary-container: "#1B272D"
    on-secondary-container: "#9BD1C4"
    tertiary: "#C9AD7A"
    on-tertiary: "#172329"
    tertiary-container: "#2C3A40"
    on-tertiary-container: "#C9AD7A"
    error: "#E4A0A5"
    on-error: "#172329"
    error-container: "#93444C"
    on-error-container: "#F3F2ED"
    background: "#222E34"
    on-background: "#F3F2ED"
    surface: "#222E34"
    surface-dim: "#172329"
    surface-bright: "#2C3A40"
    surface-container-lowest: "#152026"
    surface-container-low: "#172329"
    surface-container: "#1B272D"
    surface-container-high: "#2C3A40"
    surface-container-highest: "#36464D"
    on-surface: "#F3F2ED"
    surface-variant: "#2C3A40"
    on-surface-variant: "#B5C0BC"
    outline: "#899894"
    outline-variant: "#35454C"
```

## Typography

An editorial pairing of **Cormorant Garamond** for display and section headings with **DM Sans** for body copy, form labels, and navigation controls. Cormorant Garamond brings refined literary character at larger sizes, while DM Sans ensures crisp legibility for form inputs, email addresses, and compact mobile navigation.

```yaml
typography:
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 44px
    fontWeight: 500
    lineHeight: 52px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Cormorant Garamond"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "DM Sans"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.1px
  body-sm:
    fontFamily: "DM Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.15px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.25px
  label-md:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "DM Sans"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.8px
```

## Layout & Spacing

Desktop uses a centered editorial container (`max-w-6xl`) with a persistent 260px left-hand navigation rail and a spacious single-column main content area. Mobile collapses the sidebar into a compact horizontal scrollable tab strip below the header, stacking form fields cleanly with generous vertical rhythm.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved through subtle tonal layering (`surface` → `surface-container-low` → `surface-container`) paired with hairline `1px` borders in `outline-variant` (`#283B3D`). Drop shadows are avoided in favor of crisp architectural framing and restrained radial gradients.

## Shapes

Generous, architectural corners matching Natours' existing stylesheets: `12px` (`sm` / `DEFAULT`) for inputs and compact controls, `20px` (`md`) for cards and form panels, `28px` (`lg`) and `36px` (`xl`) for large containers, and `full` (`9999px`) for pill buttons and circular user avatars.

```yaml
rounded:
  sm: 12px
  DEFAULT: 12px
  md: 20px
  lg: 28px
  xl: 36px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are unhurried and smooth (`0.4s ease`), matching Natours' established CSS interaction rhythm.

```yaml
motion:
  state-change:
    duration: 400ms
    delay: 0ms
    timingFunction: ease
  surface-enter:
    duration: 400ms
    delay: 0ms
    timingFunction: ease
```

## Voice & Content Strategy

- **Tone of voice:** Quietly confident, hospitable, and unhurried.
- **Capitalisation:** Sentence case for headings, form labels, and navigation items; uppercase tracking only for tiny section eyebrows (e.g., `ADMIN`).
- **Button labels:** Direct verb phrases (`Save settings`, `Save password`, `Choose new photo`, `Log out`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Avatar** → `@components/avatar.html` — `avatar-image`, `avatar-editable`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
