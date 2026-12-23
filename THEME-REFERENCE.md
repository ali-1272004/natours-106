# Natours Theme Reference

Design reference extracted from the stylesheets in `public/css/`. Use the shared palette and type below as the default. Keep the listed page-specific variants where they are used.

## Core palette

| Purpose | Exact hex | Notes |
| --- | --- | --- |
| Main page background | `#222E34` | Main site canvas |
| Deep background | `#172329` | Dark surfaces, overlays, and hero gradients |
| Light background | `#2C3A40` | Raised surfaces and gradient stops |
| Primary teal | `#3F8C7E` | Primary actions and selected states |
| Light teal | `#65AA9A` | Hover states, highlights, and secondary accents |
| Deep teal | `#2D6E62` | Darker primary-action state |
| Burgundy accent | `#93444C` | Secondary accent and some buttons |
| Warm gold | `#C9AD7A` | Refined highlight and decorative accent |
| Ivory | `#F3F2ED` | Main text and light surfaces |
| Muted sage | `#B5C0BC` | Secondary body text |
| White | `#FFFFFF` | Occasional high-emphasis text |

## Additional exact solid colors

These are also used in the stylesheets; use them for the same kinds of details and states rather than introducing new colors.

| Hex | Existing use |
| --- | --- |
| `#152026` | Authentication form background |
| `#1B272D` | Authentication panel and footer background |
| `#82918D` | Subtle footer/supporting text |
| `#84938F` | Footer copyright text |
| `#899894` | Muted authentication text and placeholders |
| `#9BD1C4` | Light teal success/highlight text |
| `#A4D8C9` | Light teal status text |
| `#A95B63` | Burgundy button hover state |
| `#AA5961` | Burgundy button state |
| `#AAB7B5` | Footer secondary text |
| `#BDC8C4` | Footer social-link text |
| `#C97B83` | Rose brand/eyebrow accent |
| `#D6DFDA` | Footer form label |
| `#D9898F` | Form validation accent |
| `#E4A0A5` | Rose error/status text |
| `#E6A5AA` | Rose status text |
| `#E8B4B8` | Rose status text |
| `#F0A3AA` | Form validation highlight |

## Transparent colors and overlays

The original styles use translucent colors. The hex column gives each exact RGB color; keep the opacity value as shown when using it in a design or implementation.

| Hex color | Opacity values used |
| --- | --- |
| `#000000` | `0.15`, `0.16`, `0.20`, `0.22`, `0.30`, `0.32`, `0.35`, `0.40`, `0.45` |
| `#080F12` | `0.78` |
| `#121E22` | `0.35`, `0.95` |
| `#162328` | `0.35`, `0.60`, `0.65`, `0.68`, `0.88`, `0.97`, `0.98` |
| `#172329` | `0.05`, `0.15`, `0.30`, `0.35`, `0.40`, `0.45`, `0.48`, `0.72`, `0.75`, `0.78`, `0.80`, `0.85`, `0.95`, `0.96`, `0.97`, `0.98` |
| `#222E34` | `0.45` |
| `#2C3A40` | `0.55`, `0.80`, `0.88`, `0.98` |
| `#3F8C7E` | `0.09`, `0.10`, `0.12`, `0.13`, `0.15`, `0.18`, `0.20`, `0.30`, `0.40` |
| `#65AA9A` | `0.10`, `0.12`, `0.25`, `0.28`, `0.30`, `0.40`, `0.50`, `0.65` |
| `#93444C` | `0.12`, `0.14`, `0.15`, `0.16`, `0.20`, `0.24`, `0.30`, `0.35`, `0.40`, `0.60` |
| `#B5C0BC` | `0.62` |
| `#C9AD7A` | `0.10`, `0.12`, `0.15`, `0.18`, `0.35`, `0.40`, `0.45`, `0.50` |
| `#D9898F` | `0.35` |
| `#F0A3AA` | `0.50` |
| `#F3F2ED` | `0.035`, `0.05`, `0.06`, `0.10`, `0.12`, `0.14`, `0.15`, `0.17`, `0.20`, `0.25`, `0.30`, `0.68`, `0.75`, `0.76`, `0.78`, `0.80`, `0.92` |

## Typography

| Role | Font | Weights loaded |
| --- | --- | --- |
| Body, controls, navigation | DM Sans, sans-serif | `400`, `500`, `600`, `700`, `800` in the main stylesheet; up to `700` in the auth stylesheet |
| Headings, brand, editorial accents | Cormorant Garamond, serif | `400`, `500`, `600`, `700` |

Google Fonts imports in the project:

```text
DM Sans: 400, 500, 600, 700, 800
Cormorant Garamond: 400, 500, 600, 700
```

Use the serif for large page titles and brand marks. Use the sans-serif for body copy, labels, navigation, and controls. Typical styles include compact uppercase labels with letter spacing, large editorial headings, and body text with relaxed line height.

## Shape, motion, and layout cues

| Token | Value |
| --- | --- |
| Small radius | `12px` |
| Medium radius | `20px` |
| Large radius | `28px` |
| Extra-large radius | `36px` |
| Pill controls | `50px` or `999px` radius |
| Standard transition | `0.4s ease` |
| Main content width | Up to `1440px`, with responsive side gutters |

- Prefer generous whitespace, thin ivory borders, dark layered surfaces, and restrained teal/gold details.
- Use subtle teal and burgundy radial gradients or dark image overlays where appropriate.
- Maintain readable contrast and clear keyboard focus states.
- Layouts are responsive; existing styles commonly adapt at `1000px`, `760px`, `650px`, and `420px`.

## Page-specific differences

- `style.css` is the main source of shared tokens. It defines the main background as `#222E34` and muted text as `#B5C0BC`.
- `auth.css` uses a darker background (`#172329`), a panel (`#1B272D`), a form-side background (`#152026`), and muted text `#899894`.
- `error.css` reuses the main palette and shared typography/radius tokens.
- `overview.css` and `tour.css` use the shared palette plus page-specific translucent gradients, badges, and status colors.
- `footer.css` uses `#1B272D` and several supporting sage and rose shades listed above.

For a new account-page design, use the core palette first; use the auth-page dark surfaces where a deeper panel treatment is useful. Do not treat every listed supporting color as a new primary brand color.
