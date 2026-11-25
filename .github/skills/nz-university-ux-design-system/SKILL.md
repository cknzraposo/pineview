---
name: nz-university-ux-design-system
description: Use when designing, implementing, or reviewing university websites and interfaces inspired by New Zealand tertiary education design conventions. Covers eight university themes, reusable UI tokens, accessibility, responsive design, and fictional education experiences.
---

# New Zealand University UX/UI Design System Reference

## Purpose

This document provides an agent-ready visual design reference for creating compelling, accessible and recognisably New Zealand tertiary education experiences.

It covers the eight New Zealand universities and translates their publicly documented or observable digital colour palettes into reusable design tokens, CSS custom properties, component guidance and agent instructions.

Use this reference when an agent is asked to:

- design a university-themed website, portal, dashboard or prototype
- create a multi-university comparison or discovery experience
- produce a fictional education experience inspired by New Zealand university design conventions
- theme reusable components for a specific university
- generate accessible CSS, HTML, React or other frontend code
- create high-fidelity UX/UI specifications for designers or developers

## Important usage notes

1. These palettes are a practical digital reference, not permission to reproduce university trademarks, logos or protected visual identity assets.
2. Do not imply endorsement, affiliation or authorship by a university unless that relationship is genuine and authorised.
3. For production use, validate colours and branding requirements against the university's latest official brand guide.
4. Some universities publish comprehensive official colour specifications. Others provide limited public guidance, so parts of this reference reflect the dominant current website palette.
5. Do not copy a university website layout. Use the palette and design principles to create an original experience.
6. For fictional demonstrations, use a fictional institution name and include a clear disclaimer.

---

## Agent operating instructions

When applying this design system, the agent must:

1. Identify the selected university theme before generating UI code.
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

- selected university theme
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

Each university palette must map to this common token structure:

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

# University themes

## 1. University of Auckland | Waipapa Taumata Rau

### Visual character

A confident, research-led and institutional palette built around dark blue, mid blue and restrained greys. Suitable for authoritative information architecture, research content, student services and data-rich experiences.

### Core palette

| Role | Colour | HEX | Suggested use |
|---|---|---:|---|
| Primary | Dark blue | `#00457D` | Header, navigation, primary actions, key headings |
| Secondary | Mid blue | `#0098C3` | Links, highlights, active controls, diagrams |
| Neutral dark | Dark grey | `#333333` | Body text and dark surfaces |
| Neutral | Silver | `#CCCCCC` | Borders, dividers and disabled controls |
| Surface | Light grey | `#F1F1F1` | Subtle sections, cards and page backgrounds |
| Base | White | `#FFFFFF` | Main content surface |

### CSS tokens

```css
.theme-auckland {
  --theme-primary: #00457d;
  --theme-primary-hover: #003761;
  --theme-primary-active: #002b4d;
  --theme-on-primary: #ffffff;
  --theme-secondary: #0098c3;
  --theme-secondary-hover: #007fa3;
  --theme-on-secondary: #ffffff;
  --theme-accent: #0098c3;
  --theme-on-accent: #ffffff;
  --theme-background: #ffffff;
  --theme-surface: #ffffff;
  --theme-surface-subtle: #f1f1f1;
  --theme-border: #cccccc;
  --theme-text: #333333;
  --theme-text-muted: #5f6368;
  --theme-link: #00457d;
  --theme-focus: #0098c3;
}
```

### UX direction

- Use dark blue as the structural anchor.
- Use mid blue to create momentum and draw attention to interactive elements.
- Keep pages editorial and spacious rather than visually dense.
- Use full-width blue bands sparingly for major calls to action or section transitions.

---

## 2. Auckland University of Technology | AUT

### Visual character

Bold, practical and contemporary. The orange-led palette supports energetic, career-focused and applied-learning experiences. It works well with assertive typography, human-centred photography and modular layouts.

### Core palette

| Role | Colour | HEX | Suggested use |
|---|---|---:|---|
| Primary | Vivid orange | `#FF5A1E` | Hero emphasis, primary action, active navigation |
| Secondary | Warm amber | `#FFAC4C` | Supporting highlights and secondary emphasis |
| Dark accent | Deep orange | `#AD270C` | Hover states, dark accents and strong labels |
| Neutral dark | Black | `#000000` | Typography and navigation |
| Base | White | `#FFFFFF` | Content surfaces and contrast |

### CSS tokens

```css
.theme-aut {
  --theme-primary: #ff5a1e;
  --theme-primary-hover: #df4510;
  --theme-primary-active: #ad270c;
  --theme-on-primary: #111111;
  --theme-secondary: #ffac4c;
  --theme-secondary-hover: #f2942c;
  --theme-on-secondary: #111111;
  --theme-accent: #ad270c;
  --theme-on-accent: #ffffff;
  --theme-background: #ffffff;
  --theme-surface: #ffffff;
  --theme-surface-subtle: #fff3ed;
  --theme-border: #d6d6d6;
  --theme-text: #111111;
  --theme-text-muted: #555555;
  --theme-link: #8f210c;
  --theme-focus: #ff5a1e;
}
```

### UX direction

- Use orange with discipline. Large orange fields should be balanced by white and black.
- Use dark text on the vivid orange and amber unless contrast testing confirms another combination.
- Favour direct language, strong action labels and clear task completion states.
- Use angular or modular layouts to reinforce a hands-on, technology-led identity.

---

## 3. University of Waikato | Te Whare Wānanga o Waikato

### Visual character

A strong red and gold identity supported by dark charcoal and light neutral surfaces. Appropriate for confident navigation, strong editorial statements and distinctive cultural or institutional storytelling.

### Core palette

| Role | Colour | HEX | Suggested use |
|---|---|---:|---|
| Primary | Waikato red | `#D40100` | Primary actions, navigation and key emphasis |
| Primary alternative | Medium red | `#BE0403` | Hover states and large colour fields |
| Dark red | Dark red | `#AA0000` | Active states and deep accents |
| Secondary | Light gold | `#FAA61A` | Highlight, active indicators and data accents |
| Secondary dark | Dark gold | `#E79000` | Hover and supporting emphasis |
| Neutral dark | Blue grey | `#32373D` | Typography, footer and dark surfaces |
| Surface | Light grey | `#F2F2F2` | Cards and section backgrounds |

### CSS tokens

```css
.theme-waikato {
  --theme-primary: #d40100;
  --theme-primary-hover: #be0403;
  --theme-primary-active: #aa0000;
  --theme-on-primary: #ffffff;
  --theme-secondary: #faa61a;
  --theme-secondary-hover: #e79000;
  --theme-on-secondary: #222222;
  --theme-accent: #faa61a;
  --theme-on-accent: #222222;
  --theme-background: #ffffff;
  --theme-surface: #ffffff;
  --theme-surface-subtle: #f2f2f2;
  --theme-border: #d3d3d3;
  --theme-text: #32373d;
  --theme-text-muted: #5f6062;
  --theme-link: #aa0000;
  --theme-focus: #faa61a;
}
```

### UX direction

- Use red for confidence and direction rather than as a general background everywhere.
- Use gold for selection, momentum and storytelling accents.
- Pair strong colour with clear grid alignment and calm neutral space.
- Avoid using red alone for errors because it is also the institutional primary colour. Add an error icon, label and message.

---

## 4. Massey University | Te Kunenga ki Pūrehuroa

### Visual character

A flexible blue family with a gold accent. It can feel formal and established when dark blue dominates, or more contemporary and energetic when light and bright blues are introduced.

### Core palette

| Role | Colour | HEX | Suggested use |
|---|---|---:|---|
| Primary | Massey blue | `#004B8D` | Navigation, primary actions and links |
| Primary dark | Massey dark blue | `#0A2240` | Header, footer, hero overlay and formal content |
| Supporting blue | Massey light blue | `#4789C8` | Charts, cards and supporting interactions |
| Bright accent | Massey bright blue | `#25AAE1` | Highlights and selected states |
| Secondary | Massey gold | `#E4A024` | Calls to action and selective emphasis |
| Base | White | `#FFFFFF` | Main surface |

### CSS tokens

```css
.theme-massey {
  --theme-primary: #004b8d;
  --theme-primary-hover: #003d73;
  --theme-primary-active: #0a2240;
  --theme-on-primary: #ffffff;
  --theme-secondary: #e4a024;
  --theme-secondary-hover: #c78713;
  --theme-on-secondary: #1a1a1a;
  --theme-accent: #25aae1;
  --theme-on-accent: #102030;
  --theme-background: #ffffff;
  --theme-surface: #ffffff;
  --theme-surface-subtle: #eef5fb;
  --theme-border: #b9c8d7;
  --theme-text: #0a2240;
  --theme-text-muted: #526273;
  --theme-link: #004b8d;
  --theme-focus: #25aae1;
}
```

### UX direction

- Make blue the dominant colour family.
- Use gold only where the design needs to pop, such as a key action, badge or selected data point.
- Do not pair gold and bright blue as equal competing accents.
- Use dark blue for formal executive, research or institutional experiences.

---

## 5. Victoria University of Wellington | Te Herenga Waka

### Visual character

A sophisticated green system with warm off-white, yellow and teal accents. It is well suited to civic, policy, research, culture and place-based storytelling.

### Core palette

| Role | Colour | HEX | Suggested use |
|---|---|---:|---|
| Primary | University green | `#0D4C38` | Header, primary navigation and main actions |
| Primary alternative | Pounamu | `#105742` | Deep sections and tonal layering |
| Supporting green | Mid green | `#669787` | Cards, diagrams and secondary UI |
| Secondary | Mānuka yellow | `#FCE500` | High-energy accent and key highlights |
| Accent | Teal | `#3EC2B4` | Data, illustration and active details |
| Surface | Warm off-white | `#F8F5F0` | Main page background and editorial sections |
| Base | White | `#FFFFFF` | High-contrast surfaces |

### CSS tokens

```css
.theme-wellington {
  --theme-primary: #0d4c38;
  --theme-primary-hover: #105742;
  --theme-primary-active: #09392b;
  --theme-on-primary: #ffffff;
  --theme-secondary: #fce500;
  --theme-secondary-hover: #e0cb00;
  --theme-on-secondary: #16362b;
  --theme-accent: #3ec2b4;
  --theme-on-accent: #103c38;
  --theme-background: #f8f5f0;
  --theme-surface: #ffffff;
  --theme-surface-subtle: #e5efeb;
  --theme-border: #99b9af;
  --theme-text: #17372d;
  --theme-text-muted: #536b63;
  --theme-link: #0d4c38;
  --theme-focus: #fce500;
}
```

### UX direction

- Let green and warm off-white dominate the interface.
- Use yellow as a controlled attention device, not as body-text colour.
- Use teal for supporting data visualisation and digital interaction states.
- Favour an editorial design style with strong typography and place-based imagery.

---

## 6. University of Canterbury | Te Whare Wānanga o Waitaha

### Visual character

A red and maroon system that conveys confidence, heritage and momentum. Best balanced with generous white space, restrained gold and highly legible typography.

### Core palette

| Role | Colour | HEX | Suggested use |
|---|---|---:|---|
| Primary | UC red | `#CC0011` | Primary action, active navigation and campaign emphasis |
| Secondary | UC maroon | `#872E46` | Header, footer, hover states and formal content |
| Supporting accent | Gold | Validate before production | Small highlights and heritage references |
| Neutral dark | Black | `#000000` | Text and dark UI |
| Base | White | `#FFFFFF` | Main surface |

### CSS tokens

```css
.theme-canterbury {
  --theme-primary: #cc0011;
  --theme-primary-hover: #ad0010;
  --theme-primary-active: #8f0010;
  --theme-on-primary: #ffffff;
  --theme-secondary: #872e46;
  --theme-secondary-hover: #6f2439;
  --theme-on-secondary: #ffffff;
  --theme-accent: #872e46;
  --theme-on-accent: #ffffff;
  --theme-background: #ffffff;
  --theme-surface: #ffffff;
  --theme-surface-subtle: #f7eff1;
  --theme-border: #d7c2c8;
  --theme-text: #1a1a1a;
  --theme-text-muted: #5d5557;
  --theme-link: #a00010;
  --theme-focus: #cc0011;
}
```

### UX direction

- Use red for active, energetic and action-oriented elements.
- Use maroon for depth, formality and large background areas.
- Avoid excessive red across dense task interfaces.
- If gold is required, validate the current official colour value before production.

---

## 7. Lincoln University | Te Whare Wānaka o Aoraki

### Visual character

A vibrant royal-blue and yellow digital palette supported by charcoal. It creates a modern, optimistic experience appropriate for sustainability, land, food, science and applied research themes.

### Core palette

| Role | Colour | HEX | Suggested use |
|---|---|---:|---|
| Primary | Royal blue | `#2B4AE7` | Navigation, buttons, links and key data |
| Secondary | Bright yellow | `#FEDA2A` | Highlights, active states and calls to attention |
| Neutral dark | Charcoal | `#3C3C3C` | Text, footer and dark interface regions |
| Base | White | `#FFFFFF` | Main content surface |

### CSS tokens

```css
.theme-lincoln {
  --theme-primary: #2b4ae7;
  --theme-primary-hover: #203bc7;
  --theme-primary-active: #172eaa;
  --theme-on-primary: #ffffff;
  --theme-secondary: #feda2a;
  --theme-secondary-hover: #e2bf12;
  --theme-on-secondary: #222222;
  --theme-accent: #feda2a;
  --theme-on-accent: #222222;
  --theme-background: #ffffff;
  --theme-surface: #ffffff;
  --theme-surface-subtle: #f1f3ff;
  --theme-border: #c9cdec;
  --theme-text: #2f2f2f;
  --theme-text-muted: #606060;
  --theme-link: #203bc7;
  --theme-focus: #feda2a;
}
```

### UX direction

- Use blue as the main structural and interaction colour.
- Use yellow for optimistic highlights and selected states with dark text.
- Bring land and sustainability themes through imagery, content and patterns rather than introducing unapproved greens.
- Keep the visual system clean and contemporary.

---

## 8. University of Otago | Ōtākou Whakaihu Waka

### Visual character

A distinctive blue and gold system that combines heritage with contemporary energy. It supports strong storytelling, premium institutional experiences and expressive digital communications.

### Core palette

| Role | Colour | HEX | Suggested use |
|---|---|---:|---|
| Primary | St Andrew's Blue | `#060D87` | Header, navigation, primary actions and hero areas |
| Secondary | Gold Rush | `#F4B142` | Calls to action, highlights and storytelling |
| Primary dark | Deep blue | `#000044` | Footer, formal content and high-contrast panels |
| Secondary dark | Deep gold | `#EE8A07` | Hover states and warm accents |
| Digital accent | True blue | `#317BFF` | Links, data and interactive highlights |
| Supporting surface | Sky | `#DAEBFC` | Information panels and soft backgrounds |
| Main surface | Ivory | `#FBF9ED` | Warm editorial background |
| Base | White | `#FFFFFF` | High-contrast content surface |

### CSS tokens

```css
.theme-otago {
  --theme-primary: #060d87;
  --theme-primary-hover: #050a6f;
  --theme-primary-active: #000044;
  --theme-on-primary: #ffffff;
  --theme-secondary: #f4b142;
  --theme-secondary-hover: #ee8a07;
  --theme-on-secondary: #060d87;
  --theme-accent: #317bff;
  --theme-on-accent: #ffffff;
  --theme-background: #fbf9ed;
  --theme-surface: #ffffff;
  --theme-surface-subtle: #daebfc;
  --theme-border: #b8c8df;
  --theme-text: #000044;
  --theme-text-muted: #4d5275;
  --theme-link: #060d87;
  --theme-focus: #f4b142;
}
```

### UX direction

- Use St Andrew's Blue as the dominant institutional colour.
- Use Gold Rush to create warmth and draw attention to priority actions.
- Use ivory instead of pure white for large editorial backgrounds when a warmer experience is desired.
- Use true blue for digital interaction details, but do not let it compete with the main institutional blue.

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

# Multi-university experiences

When multiple universities appear in one interface:

1. Use a neutral parent design system for the overall application shell.
2. Apply university colours only to the relevant card, profile, filter, tab or detail page.
3. Do not use all eight university colours simultaneously in the same navigation system.
4. Keep comparison charts neutral and use university colours as identifiers only.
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
| Formal research or executive experience | Auckland, Massey dark-blue treatment, Wellington green, Otago deep-blue treatment |
| Applied learning or career-focused experience | AUT or Lincoln |
| Strong heritage and institutional confidence | Canterbury, Otago or Waikato |
| Civic, policy or community narrative | Wellington |
| Data-rich student or research portal | Auckland, Massey or Lincoln |
| Warm editorial storytelling | Wellington or Otago |

Do not select a university theme merely because its colour is visually appealing. The theme should support the experience, audience and content.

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
[university theme]

Use the matching semantic tokens from the New Zealand University UX/UI Design System Reference.

Requirements:
- Create an original design rather than copying the university website.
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

- [ ] The selected university theme is clearly stated.
- [ ] All colours come from the relevant theme or approved semantic status tokens.
- [ ] Primary and secondary colours are not used with equal visual dominance.
- [ ] Text contrast has been checked.
- [ ] Yellow and gold surfaces use dark foreground text where required.
- [ ] Focus states are visible and not removed.
- [ ] Navigation works at mobile width.
- [ ] Components include hover, focus, active and disabled states.
- [ ] Error states include text and an icon, not colour alone.
- [ ] Māori names and macrons are preserved.
- [ ] The experience uses New Zealand English.
- [ ] The design is original and does not reproduce a university website.
- [ ] No affiliation or endorsement is implied without authorisation.
- [ ] Any non-official or inferred values are clearly identified.

---

# Source status and confidence

| University | Palette status | Production guidance |
|---|---|---|
| University of Auckland | Public web-style values available, but the historic web guide may not represent every current token | Validate against the latest brand platform before production |
| AUT | Current public digital palette is observable, but comprehensive current official colour documentation is limited publicly | Validate with AUT Marketing before production |
| University of Waikato | Web colours documented through a public reference based on Waikato brand standards | Confirm against the latest official brand standards |
| Massey University | Official public brand-library values | Use in accordance with Massey's brand usage rules |
| Victoria University of Wellington | Official public primary and additional colour guidance | Use the published colour hierarchy and accessibility guidance |
| University of Canterbury | Official public UC red and maroon values available | Validate any gold or extended palette before production |
| Lincoln University | Current public digital palette is observable, but a comprehensive official public guide was not identified | Validate with Lincoln University before production |
| University of Otago | Official public brand-guide values | Use in accordance with Otago's brand and accessibility guidance |

---

# Reference URLs

- University of Auckland web style guide: https://cdn.auckland.ac.nz/assets/central/about/the-university/how-the-university-works/policy-and-administration/web-style-guide.pdf
- AUT website: https://www.aut.ac.nz/
- University of Waikato website: https://www.waikato.ac.nz/
- Massey University brand guidelines: https://brandlibrary.massey.ac.nz/brand-guidelines
- Victoria University of Wellington branding colours: https://www.wgtn.ac.nz/international/agents/about-our-university
- Victoria University of Wellington additional colours: https://cms.wgtn.ac.nz/__data/assets/pdf_file/0018/2211048/additional-branding-colours.pdf
- University of Canterbury brand management policy: https://www.canterbury.ac.nz/about-uc/corporate-information/policies/advertising-and-brand-management-policy
- Lincoln University website: https://www.lincoln.ac.nz/
- University of Otago brand guide: https://www.otago.ac.nz/marketing-services/resources/university-of-otago-brand-guide
