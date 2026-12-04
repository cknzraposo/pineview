---
name: nz-university-ux-design-system
description: Use when designing, implementing, or reviewing university websites and interfaces inspired by New Zealand tertiary education design conventions. Covers eight anonymised theme archetypes, reusable UI tokens, accessibility, responsive design, and fictional education experiences that do not name or imitate real institutions.
---

# New Zealand University UX/UI Design System Reference

## Purpose

This document provides an agent-ready visual design reference for creating compelling, accessible and recognisably New Zealand tertiary education experiences.

It offers eight anonymised theme archetypes drawn from colour and layout conventions common in New Zealand tertiary education, and translates them into reusable design tokens, CSS custom properties, component guidance and agent instructions. The archetypes describe kinds of institution, not any real university.

Use this reference when an agent is asked to:

- design a university-themed website, portal, dashboard or prototype
- create a multi-university comparison or discovery experience
- produce a fictional education experience inspired by New Zealand university design conventions
- theme reusable components for a theme archetype
- generate accessible CSS, HTML, React or other frontend code
- create high-fidelity UX/UI specifications for designers or developers

## Important usage notes

1. Do not name, imitate or claim to represent a real institution. Themes are archetypes; Pine View and other demonstrations must use a fictional institution name.
2. These palettes are original illustrative values. They are not drawn from, and must not be adjusted to match, any university's colours, trademarks, logos or protected visual identity. If a generated design starts to resemble a real institution, change it.
3. Do not imply endorsement, affiliation or authorship by a university unless that relationship is genuine and authorised.
4. For an institution's own production use, validate colours and branding requirements against that institution's latest official brand guide.
5. Palette values are illustrative starting points, not official specifications.
6. Do not copy any university website layout. Use the palette and design principles to create an original experience.
7. For demonstrations, include a clear disclaimer that the institution and its experiences are invented.

---

## Agent operating instructions

When applying this design system, the agent must:

1. Identify the selected theme archetype before generating UI code.
2. Load the matching design tokens from this document.
3. Map raw palette values to semantic roles, such as primary, accent, background, surface and text.
4. Use the primary colour for major navigation, structural emphasis and high-confidence actions.
5. Use the secondary colour selectively for emphasis, active states, key data points and calls to action.
6. Never rely on colour alone to communicate state, meaning or hierarchy.
7. Check foreground and background combinations against WCAG 2.2 AA contrast requirements.
8. Use generous whitespace, restrained decoration and clear information hierarchy.
9. Prefer purposeful motion and subtle interaction feedback over decorative animation.
10. Ensure every interaction is usable with keyboard, touch and screen readers.
11. Preserve macrons and official Māori names when they are provided.
12. Use New Zealand English in visible interface copy.

### Required output from a design agent

For each generated experience, provide:

- selected theme archetype
- semantic colour-token mapping
- typography recommendation
- component and layout approach
- accessibility considerations
- responsive behaviour
- complete CSS variables
- implementation-ready component styles
- any assumptions or non-official values used

---

## Shared semantic design-token model

Each theme palette must map to this common token structure:

```css
:root {
  --theme-primary: #000000;
  --theme-primary-hover: #000000;
  --theme-primary-active: #000000;
  --theme-on-primary: #ffffff;

  --theme-secondary: #000000;
  --theme-secondary-hover: #000000;
  --theme-on-secondary: #000000;

  --theme-accent: #000000;
  --theme-on-accent: #000000;

  --theme-background: #ffffff;
  --theme-surface: #ffffff;
  --theme-surface-subtle: #f5f5f5;
  --theme-border: #d0d0d0;

  --theme-text: #1f1f1f;
  --theme-text-muted: #5c5c5c;
  --theme-link: var(--theme-primary);
  --theme-focus: var(--theme-secondary);

  --theme-success: #2e7d32;
  --theme-warning: #9a6700;
  --theme-danger: #b42318;
  --theme-info: #0067a0;
}
```

Do not use brand accent colours as status colours unless the visual meaning remains unambiguous. Validation, warning, danger and success states should use stable semantic tokens and include an icon and visible label.

---

# Theme archetypes

These palettes are original to this reference. They were chosen to avoid the colour pairings associated with any real institution. Each foreground and background pair in the tokens meets WCAG 2.2 AA contrast, and every value is illustrative.

## Theme A: Metropolitan research university

### Visual character

A measured, research-led palette built around deep indigo, periwinkle and cool greys. Suitable for authoritative information architecture, research content, student services and data-rich experiences.

### Core palette

| Role | Colour | HEX | Suggested use |
|---|---|---:|---|
| Primary | Deep indigo | `#2F2A5E` | Header, navigation, primary actions and key headings |
| Secondary | Periwinkle | `#7B83D6` | Highlights, selected states and diagrams |
| Neutral dark | Graphite | `#2B2D33` | Body text and dark surfaces |
| Neutral | Cool grey | `#C9CCD6` | Borders, dividers and disabled controls |
| Surface | Mist | `#F1F2F7` | Subtle sections, cards and page backgrounds |
| Base | White | `#FFFFFF` | Main content surface |

### CSS tokens

```css
.theme-metro-research {
  --theme-primary: #2f2a5e;
  --theme-primary-hover: #262250;
  --theme-primary-active: #1d1a40;
  --theme-on-primary: #ffffff;
  --theme-secondary: #7b83d6;
  --theme-secondary-hover: #9aa0e0;
  --theme-on-secondary: #14122b;
  --theme-accent: #7b83d6;
  --theme-on-accent: #14122b;
  --theme-background: #ffffff;
  --theme-surface: #ffffff;
  --theme-surface-subtle: #f1f2f7;
  --theme-border: #c9ccd6;
  --theme-text: #2b2d33;
  --theme-text-muted: #5a5d6b;
  --theme-link: #3f3a80;
  --theme-focus: #5a62c4;
}
```

### UX direction

- Use deep indigo as the structural anchor.
- Use periwinkle sparingly to draw attention to interactive and selected elements, with dark text.
- Keep pages editorial and spacious rather than visually dense.
- Use full-width indigo bands only for major calls to action or section transitions.

---

## Theme B: Applied and career-focused university

### Visual character

Practical, contemporary and confident. A deep teal and mint palette supports applied-learning and career-focused experiences, and works well with direct typography, human-centred photography and modular layouts.

### Core palette

| Role | Colour | HEX | Suggested use |
|---|---|---:|---|
| Primary | Deep teal | `#0B5D5B` | Primary action, active navigation and hero emphasis |
| Secondary | Mint | `#7FD1BD` | Supporting highlights and secondary emphasis |
| Dark accent | Spruce | `#064240` | Hover states, dark accents and strong labels |
| Neutral dark | Near black | `#151918` | Typography and navigation |
| Base | White | `#FFFFFF` | Content surfaces and contrast |

### CSS tokens

```css
.theme-applied-career {
  --theme-primary: #0b5d5b;
  --theme-primary-hover: #084e4c;
  --theme-primary-active: #064240;
  --theme-on-primary: #ffffff;
  --theme-secondary: #7fd1bd;
  --theme-secondary-hover: #62c2aa;
  --theme-on-secondary: #0d2622;
  --theme-accent: #064240;
  --theme-on-accent: #ffffff;
  --theme-background: #ffffff;
  --theme-surface: #ffffff;
  --theme-surface-subtle: #eaf6f2;
  --theme-border: #c8d9d5;
  --theme-text: #151918;
  --theme-text-muted: #4f5c59;
  --theme-link: #0b5d5b;
  --theme-focus: #0b7f7b;
}
```

### UX direction

- Use teal with discipline; balance large teal fields with white and near-black.
- Use dark text on mint and confirm any other combination with contrast testing.
- Favour direct language, strong action labels and clear task completion states.
- Use modular layouts to reinforce a hands-on, practice-led identity.

---

## Theme C: Regional university with a cultural voice

### Visual character

A warm berry and blush palette supported by charcoal and soft neutral surfaces. Appropriate for confident navigation, strong editorial statements and community, place-based and cultural storytelling.

### Core palette

| Role | Colour | HEX | Suggested use |
|---|---|---:|---|
| Primary | Berry | `#7A1F4B` | Primary actions, navigation and key emphasis |
| Primary dark | Deep berry | `#5C1738` | Hover states and large colour fields |
| Secondary | Blush | `#F2B8C6` | Highlights, active indicators and data accents |
| Neutral dark | Charcoal | `#2E2F33` | Typography, footer and dark surfaces |
| Surface | Warm grey | `#F4F1F1` | Cards and section backgrounds |

### CSS tokens

```css
.theme-regional-cultural {
  --theme-primary: #7a1f4b;
  --theme-primary-hover: #681a40;
  --theme-primary-active: #5c1738;
  --theme-on-primary: #ffffff;
  --theme-secondary: #f2b8c6;
  --theme-secondary-hover: #e99cb0;
  --theme-on-secondary: #2a0d1a;
  --theme-accent: #f2b8c6;
  --theme-on-accent: #2a0d1a;
  --theme-background: #ffffff;
  --theme-surface: #ffffff;
  --theme-surface-subtle: #f4f1f1;
  --theme-border: #d8cdd1;
  --theme-text: #2e2f33;
  --theme-text-muted: #5f5a5e;
  --theme-link: #7a1f4b;
  --theme-focus: #a8336c;
}
```

### UX direction

- Use berry for confidence and direction rather than as a general background everywhere.
- Use blush for selection, momentum and storytelling accents, always with dark text.
- Pair strong colour with clear grid alignment and calm neutral space.
- Do not rely on berry alone for errors; use the shared danger token with an icon, label and message.

---

## Theme D: Multi-campus and distance university

### Visual character

A calm slate and sky family that feels steady across many locations and modes of study. It reads as formal when slate dominates and lighter and more open when sky tints are introduced.

### Core palette

| Role | Colour | HEX | Suggested use |
|---|---|---:|---|
| Primary | Slate | `#3E5468` | Navigation, primary actions and links |
| Primary dark | Deep slate | `#24333F` | Header, footer, hero overlay and formal content |
| Secondary | Sky | `#8CBFE0` | Highlights, selected states and calls to action |
| Supporting surface | Pale sky | `#EDF4F9` | Charts, cards and information panels |
| Base | White | `#FFFFFF` | Main surface |

### CSS tokens

```css
.theme-multi-campus {
  --theme-primary: #3e5468;
  --theme-primary-hover: #334657;
  --theme-primary-active: #24333f;
  --theme-on-primary: #ffffff;
  --theme-secondary: #8cbfe0;
  --theme-secondary-hover: #6faad2;
  --theme-on-secondary: #13222e;
  --theme-accent: #8cbfe0;
  --theme-on-accent: #13222e;
  --theme-background: #ffffff;
  --theme-surface: #ffffff;
  --theme-surface-subtle: #edf4f9;
  --theme-border: #bccad6;
  --theme-text: #24333f;
  --theme-text-muted: #536373;
  --theme-link: #2f5c85;
  --theme-focus: #3a7ab0;
}
```

### UX direction

- Make slate the dominant colour family.
- Use sky only where the design needs lift, such as a selected state, badge or key data point.
- Keep online and on-campus experiences visually consistent so learners recognise the same service.
- Use deep slate for formal executive, research or institutional experiences.

---

## Theme E: Civic and policy-focused university

### Visual character

A restrained granite and sage system with warm off-white surfaces. It suits civic, policy, research and place-based storytelling where clarity and calm matter more than visual energy.

### Core palette

| Role | Colour | HEX | Suggested use |
|---|---|---:|---|
| Primary | Granite | `#3A3F47` | Header, primary navigation and main actions |
| Secondary | Sage | `#9DB8A0` | Cards, diagrams and secondary UI |
| Accent | Deep sage | `#4E6B52` | Data, links in context and active details |
| Surface | Warm off-white | `#F7F5F0` | Main page background and editorial sections |
| Base | White | `#FFFFFF` | High-contrast surfaces |

### CSS tokens

```css
.theme-civic-policy {
  --theme-primary: #3a3f47;
  --theme-primary-hover: #30343b;
  --theme-primary-active: #25282e;
  --theme-on-primary: #ffffff;
  --theme-secondary: #9db8a0;
  --theme-secondary-hover: #86a68a;
  --theme-on-secondary: #18241a;
  --theme-accent: #4e6b52;
  --theme-on-accent: #ffffff;
  --theme-background: #f7f5f0;
  --theme-surface: #ffffff;
  --theme-surface-subtle: #e9eee8;
  --theme-border: #b9c4ba;
  --theme-text: #25282e;
  --theme-text-muted: #555b60;
  --theme-link: #3e5a42;
  --theme-focus: #4e6b52;
}
```

### UX direction

- Let granite and warm off-white dominate the interface.
- Use sage as a supporting tone, not as body-text colour.
- Use deep sage for data visualisation and digital interaction states.
- Favour an editorial style with strong typography and place-based imagery.

---

## Theme F: Established campus university

### Visual character

A charcoal and copper system that conveys confidence, heritage and momentum. Best balanced with generous white space and highly legible typography.

### Core palette

| Role | Colour | HEX | Suggested use |
|---|---|---:|---|
| Primary | Charcoal | `#2F3138` | Header, navigation and formal content |
| Secondary | Copper | `#A35F34` | Primary action emphasis and campaign highlights |
| Secondary dark | Deep copper | `#8C5230` | Hover states and copper-coloured text |
| Surface | Parchment | `#F7F2EC` | Section backgrounds and cards |
| Base | White | `#FFFFFF` | Main surface |

### CSS tokens

```css
.theme-established-campus {
  --theme-primary: #2f3138;
  --theme-primary-hover: #25272d;
  --theme-primary-active: #1b1c21;
  --theme-on-primary: #ffffff;
  --theme-secondary: #a35f34;
  --theme-secondary-hover: #8c5230;
  --theme-on-secondary: #ffffff;
  --theme-accent: #8c5230;
  --theme-on-accent: #ffffff;
  --theme-background: #ffffff;
  --theme-surface: #ffffff;
  --theme-surface-subtle: #f7f2ec;
  --theme-border: #d9cdc2;
  --theme-text: #1f2025;
  --theme-text-muted: #5b5a5d;
  --theme-link: #8c5230;
  --theme-focus: #a35f34;
}
```

### UX direction

- Use charcoal for structure, formality and large background areas.
- Use copper for active, action-oriented elements; use deep copper for copper-coloured text.
- Avoid excessive copper across dense task interfaces.
- Let photography and content carry heritage rather than decorative ornament.

---

## Theme G: Land-based specialist university

### Visual character

A grounded moss and clay palette supported by charcoal. It creates a practical, optimistic experience appropriate for sustainability, land, food, science and applied research themes.

### Core palette

| Role | Colour | HEX | Suggested use |
|---|---|---:|---|
| Primary | Moss | `#3F6133` | Navigation, buttons, links and key data |
| Secondary | Clay | `#C88D5E` | Highlights, selected states and calls to attention |
| Neutral dark | Charcoal | `#33352F` | Text, footer and dark interface regions |
| Surface | Oat | `#F5F2EA` | Information panels and soft backgrounds |
| Base | White | `#FFFFFF` | Main content surface |

### CSS tokens

```css
.theme-land-based {
  --theme-primary: #3f6133;
  --theme-primary-hover: #34512a;
  --theme-primary-active: #2a4222;
  --theme-on-primary: #ffffff;
  --theme-secondary: #c88d5e;
  --theme-secondary-hover: #b77a4a;
  --theme-on-secondary: #2a1a0e;
  --theme-accent: #c88d5e;
  --theme-on-accent: #2a1a0e;
  --theme-background: #ffffff;
  --theme-surface: #ffffff;
  --theme-surface-subtle: #f5f2ea;
  --theme-border: #cfd3c4;
  --theme-text: #33352f;
  --theme-text-muted: #5c5f55;
  --theme-link: #3f6133;
  --theme-focus: #5a8a48;
}
```

### UX direction

- Use moss as the main structural and interaction colour.
- Use clay for warm highlights and selected states with dark text.
- Bring land and sustainability themes through imagery, content and patterns rather than extra colours.
- Keep the visual system clean and contemporary.

---

## Theme H: Historic collegiate university

### Visual character

A deep ink and verdigris system on warm parchment that combines heritage with contemporary clarity. It supports strong storytelling, long-form reading and expressive institutional communications.

### Core palette

| Role | Colour | HEX | Suggested use |
|---|---|---:|---|
| Primary | Ink | `#1C2B33` | Header, navigation, primary actions and hero areas |
| Secondary | Verdigris | `#5E9C8F` | Highlights, storytelling and selected states |
| Secondary dark | Deep verdigris | `#3D6E63` | Interaction details and accent text |
| Supporting surface | Pale verdigris | `#E4EFEC` | Information panels and soft backgrounds |
| Main surface | Parchment | `#FAF7EF` | Warm editorial background |
| Base | White | `#FFFFFF` | High-contrast content surface |

### CSS tokens

```css
.theme-historic-collegiate {
  --theme-primary: #1c2b33;
  --theme-primary-hover: #152128;
  --theme-primary-active: #0e171c;
  --theme-on-primary: #ffffff;
  --theme-secondary: #5e9c8f;
  --theme-secondary-hover: #74ada1;
  --theme-on-secondary: #0b1a17;
  --theme-accent: #3d6e63;
  --theme-on-accent: #ffffff;
  --theme-background: #faf7ef;
  --theme-surface: #ffffff;
  --theme-surface-subtle: #e4efec;
  --theme-border: #c2cfcb;
  --theme-text: #1c2b33;
  --theme-text-muted: #4f5c61;
  --theme-link: #2c5a68;
  --theme-focus: #3d6e63;
}
```

### UX direction

- Use ink as the dominant institutional colour.
- Use verdigris to create warmth and draw attention to priority actions, with dark text.
- Use parchment instead of pure white for large editorial backgrounds when a warmer experience is desired.
- Use deep verdigris for interaction details so it does not compete with the main ink colour.

---

# Universal component patterns

## Buttons

```css
.button {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border: 2px solid transparent;
  border-radius: 0.375rem;
  font: inherit;
  font-weight: 700;
  line-height: 1.2;
  cursor: pointer;
  transition: background-color 160ms ease, border-color 160ms ease,
    color 160ms ease, transform 160ms ease;
}

.button:focus-visible {
  outline: 3px solid var(--theme-focus);
  outline-offset: 3px;
}

.button--primary {
  color: var(--theme-on-primary);
  background: var(--theme-primary);
}

.button--primary:hover {
  background: var(--theme-primary-hover);
}

.button--primary:active {
  background: var(--theme-primary-active);
  transform: translateY(1px);
}

.button--secondary {
  color: var(--theme-on-secondary);
  background: var(--theme-secondary);
}

.button--outline {
  color: var(--theme-primary);
  background: transparent;
  border-color: var(--theme-primary);
}
```

## Cards

```css
.card {
  color: var(--theme-text);
  background: var(--theme-surface);
  border: 1px solid var(--theme-border);
  border-radius: 0.75rem;
  box-shadow: 0 8px 24px rgb(0 0 0 / 8%);
  overflow: hidden;
}

.card__body {
  padding: clamp(1rem, 2vw, 1.5rem);
}

.card__eyebrow {
  color: var(--theme-primary);
  font-size: 0.8125rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
```

## Links

```css
a {
  color: var(--theme-link);
  text-decoration-thickness: 0.1em;
  text-underline-offset: 0.16em;
}

a:hover {
  text-decoration-thickness: 0.16em;
}

a:focus-visible {
  outline: 3px solid var(--theme-focus);
  outline-offset: 3px;
  border-radius: 0.125rem;
}
```

## Form controls

```css
.form-control {
  width: 100%;
  min-height: 44px;
  padding: 0.75rem;
  color: var(--theme-text);
  background: var(--theme-surface);
  border: 1px solid var(--theme-border);
  border-radius: 0.375rem;
  font: inherit;
}

.form-control:focus {
  border-color: var(--theme-primary);
  outline: 3px solid color-mix(in srgb, var(--theme-focus) 45%, transparent);
  outline-offset: 1px;
}

.form-error {
  color: var(--theme-danger);
  font-weight: 600;
}
```

## Navigation

```css
.site-header {
  color: var(--theme-on-primary);
  background: var(--theme-primary);
}

.site-nav__link {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  padding: 0.65rem 0.8rem;
  color: inherit;
  text-decoration: none;
}

.site-nav__link[aria-current="page"] {
  box-shadow: inset 0 -4px 0 var(--theme-secondary);
  font-weight: 800;
}
```

---

# Layout and visual hierarchy

## Recommended layout principles

- Use a responsive 12-column grid for desktop and a four-column grid for mobile.
- Keep reading-width content between 60 and 75 characters per line.
- Use a maximum content width between `1200px` and `1440px` for major page shells.
- Use spacing increments based on `4px` or `8px`.
- Use large whitespace intervals to separate concepts rather than relying on borders everywhere.
- Use asymmetry selectively for campaigns and storytelling, but preserve predictable alignment for task completion.
- Keep critical actions visible without making every action visually prominent.

## Spacing scale

```css
:root {
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.5rem;
  --space-6: 2rem;
  --space-7: 3rem;
  --space-8: 4rem;
  --space-9: 6rem;
}
```

## Border radius

```css
:root {
  --radius-small: 0.25rem;
  --radius-medium: 0.5rem;
  --radius-large: 0.75rem;
  --radius-pill: 999px;
}
```

Use moderate radii. Avoid excessive rounded containers that make an institutional interface feel like a generic consumer application.

---

# Typography guidance

Official university typefaces may be licensed or restricted. Unless official licensed fonts are available, use a high-quality accessible system stack.

```css
:root {
  --font-sans: Inter, Aptos, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  --font-serif: Georgia, "Times New Roman", serif;
}

body {
  font-family: var(--font-sans);
  font-size: 1rem;
  line-height: 1.6;
}

h1,
h2,
h3 {
  color: var(--theme-text);
  line-height: 1.15;
  text-wrap: balance;
}

h1 {
  font-size: clamp(2.25rem, 5vw, 4.5rem);
}

h2 {
  font-size: clamp(1.75rem, 3vw, 3rem);
}

h3 {
  font-size: clamp(1.25rem, 2vw, 1.75rem);
}
```

### Typography behaviours

- Use sentence case for headings and controls.
- Avoid all-caps headings except for short eyebrow labels.
- Use a minimum body size of `16px`.
- Use clear label and helper-text relationships in forms.
- Use serif typography selectively for heritage or editorial storytelling, not for dense transactional UI.

---

# Accessibility requirements

The agent must treat accessibility as a design constraint, not a later validation step.

## Minimum requirements

- Meet WCAG 2.2 AA.
- Provide at least `4.5:1` contrast for normal text.
- Provide at least `3:1` contrast for large text and meaningful interface graphics.
- Make touch targets at least `44px` by `44px` where practical.
- Support keyboard navigation and visible focus states.
- Use semantic HTML before ARIA.
- Provide text alternatives for meaningful images.
- Do not place important text over uncontrolled photography without an accessible overlay.
- Respect `prefers-reduced-motion`.
- Support browser zoom up to 200 per cent without loss of functionality.
- Use icons with labels for unfamiliar or consequential actions.
- Pair status colours with text and symbols.

## Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

# Imagery and visual storytelling

Use authentic, human-centred imagery that reflects the university context and Aotearoa New Zealand.

Prefer imagery showing:

- students actively learning, collaborating and creating
- research activity and real-world impact
- campuses as lived environments rather than empty architecture
- place, whenua, community and regional context
- diverse learners, staff and communities represented naturally
- technology in use rather than generic device imagery

Avoid:

- generic stock photography that could represent any institution
- artificial diversity compositions
- excessive hero carousels
- text embedded in imagery
- decorative imagery that competes with core tasks
- cultural motifs without appropriate context, permission or understanding

---

# Multi-theme experiences

When multiple fictional institutions or themes appear in one interface:

1. Use a neutral parent design system for the overall application shell.
2. Apply theme colours only to the relevant card, profile, filter, tab or detail page.
3. Do not use all eight theme palettes simultaneously in the same navigation system.
4. Keep comparison charts neutral and use theme colours as identifiers only.
5. Include text labels and legends because colour alone is insufficient.
6. Maintain equal visual weight unless ranking or prioritisation is intentional and explained.

### Neutral shell tokens

```css
.theme-neutral {
  --theme-primary: #1f2937;
  --theme-primary-hover: #111827;
  --theme-primary-active: #030712;
  --theme-on-primary: #ffffff;
  --theme-secondary: #e5e7eb;
  --theme-secondary-hover: #d1d5db;
  --theme-on-secondary: #111827;
  --theme-background: #f8fafc;
  --theme-surface: #ffffff;
  --theme-surface-subtle: #f1f5f9;
  --theme-border: #cbd5e1;
  --theme-text: #172033;
  --theme-text-muted: #566175;
  --theme-link: #155eaa;
  --theme-focus: #2563eb;
}
```

---

# Agent decision framework

Use the following logic when selecting a theme:

| Experience goal | Recommended theme characteristics |
|---|---|
| Formal research or executive experience | A, D (dark-blue treatment), E or H (deep-blue treatment) |
| Applied learning or career-focused experience | B or G |
| Strong heritage and institutional confidence | C, F or H |
| Civic, policy or community narrative | E |
| Data-rich student or research portal | A, D or G |
| Warm editorial storytelling | E or H |

Do not select a theme merely because its colour is visually appealing. The theme should support the experience, audience and content.

---

# Agent prompt template

Use this template when instructing a design or coding agent:

```text
Design a compelling, accessible UX/UI for [experience name].

Audience:
[audience]

Primary user goal:
[user goal]

Selected theme:
[theme archetype]

Use the matching semantic tokens from the New Zealand University UX/UI Design System Reference.

Requirements:
- Create an original design for a fictional institution; do not copy or name any real university.
- Meet WCAG 2.2 AA.
- Use New Zealand English.
- Preserve te reo Māori names and macrons.
- Use the primary colour for structure and high-confidence actions.
- Use secondary and accent colours selectively.
- Provide complete responsive behaviour for mobile, tablet and desktop.
- Include visible keyboard focus, hover, active, disabled, loading, empty and error states.
- Use semantic HTML and reusable components.
- Provide the final token mapping and complete CSS variables.
- Explain any assumptions and identify values requiring official brand validation.

Deliver:
1. UX rationale
2. Page and component structure
3. Responsive layout
4. Design tokens
5. Implementation-ready code
6. Accessibility checklist
```

---

# Quality checklist for generated UI

Before completing a design, the agent must verify:

- [ ] The selected theme archetype is clearly stated.
- [ ] All colours come from the relevant theme or approved semantic status tokens.
- [ ] Primary and secondary colours are not used with equal visual dominance.
- [ ] Text contrast has been checked.
- [ ] Light secondary surfaces, such as mint, blush, sky, sage or clay, use dark foreground text.
- [ ] Focus states are visible and not removed.
- [ ] Navigation works at mobile width.
- [ ] Components include hover, focus, active and disabled states.
- [ ] Error states include text and an icon, not colour alone.
- [ ] Māori names and macrons are preserved.
- [ ] The experience uses New Zealand English.
- [ ] The design is original, uses a fictional institution and does not name or reproduce any real university.
- [ ] No affiliation or endorsement is implied without authorisation.
- [ ] Any non-official or inferred values are clearly identified.

---

# Source status and confidence

| Theme archetypes | Palette status | Guidance |
|---|---|---|
| A to H | Illustrative values derived from colour conventions observed across public New Zealand university websites; no theme is an official or endorsed palette | Use only with a fictional institution. Review any value that closely resembles a current institutional identity and adjust it before public use. An institution adapting this reference should substitute its own approved brand tokens. |

Source references to individual institutions have been removed so that this reference does not represent or imply affiliation with any university. Do not reintroduce institution names, brand names or brand-guide links.
