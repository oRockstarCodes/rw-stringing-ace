---
name: rwangqz.ca
description: One name, three surfaces: Melon Files (a dusty-pink lab-notebook wiki), the flat type-led personal pages, and RW Stringing's glowing gold pages.
colors:
  wiki-paper: "#fbf6f8"
  wiki-rule: "#e6d3dc"
  wiki-gray: "#7d6b74"
  wiki-ink-soft: "#43393e"
  wiki-ink: "#231f20"
  wiki-rose: "#8c4a67"
  wiki-plum: "#6f5666"
  wiki-band: "#ead3de"
  wiki-band-text: "#2a1d24"
  wiki-chip: "#3a2d34"
  wiki-chip-text: "#f4d9e4"
  wiki-night: "#1c181a"
  wiki-night-rose: "#d4a0b7"
  wiki-night-band: "#4a3540"
  site-night: "#0f0f11"
  site-card: "#181819"
  site-border: "#2e2e30"
  site-text: "#f5f5f5"
  site-muted: "#a1a1aa"
  site-gold: "#ffc105"
typography:
  wiki-header:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  wiki-body:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
  wiki-code:
    fontFamily: "JetBrains Mono, monospace"
  personal-display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  personal-body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontWeight: 400
  stringing-display:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontWeight: 700
    letterSpacing: "-0.02em"
  stringing-body:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontWeight: 400
rounded:
  wiki: "6px"
  site-md: "10px"
  site-lg: "12px"
  site-pill: "9999px"
spacing:
  wiki-grid: "16px"
  site-grid: "48px"
  site-container-pad: "1.5rem"
components:
  wiki-band:
    backgroundColor: "{colors.wiki-band}"
    textColor: "{colors.wiki-band-text}"
    rounded: "{rounded.wiki}"
    padding: "0.5rem 0.95rem"
  wiki-chip:
    backgroundColor: "{colors.wiki-chip}"
    textColor: "{colors.wiki-chip-text}"
    rounded: "{rounded.wiki}"
  button-flat:
    backgroundColor: "{colors.site-gold}"
    textColor: "{colors.site-night}"
    rounded: "{rounded.site-md}"
  button-gold:
    backgroundColor: "{colors.site-gold}"
    textColor: "{colors.site-night}"
    rounded: "{rounded.site-pill}"
  card-premium:
    backgroundColor: "{colors.site-card}"
    textColor: "{colors.site-text}"
    rounded: "{rounded.site-lg}"
---

# Design System: rwangqz.ca

## Overview

**Creative North Star: "The Lab Notebook"** (for Melon Files)

rwangqz.ca has three surfaces. **Melon Files** (`/melon-files/*`, Quartz, `wiki/custom.scss`) is an engineering pad made public: black ink on dusty pink, grid paper behind hubs, form-header bands that say where you are, a ruled pink margin down every note, and section headings that run out into a short trace ending at a via. Each course is drawn the way its subject draws things (circuits, logic, timing). **The personal pages** (`/`, `/about`, `/projects` and the 404) are flat and type-led: wide Archivo lettering, ruled lists and one gold accent on charcoal, with the 3D head as the only illustration. **RW Stringing** (`/stringing/*`) keeps the earlier gold-accented stage with soft glows and gradient headings.

The wiki is deliberately precise and quiet: flat surfaces, a 6px radius, depth by tone and rule rather than shadow, and motion reserved for diagrams that teach. The personal pages are plain, and loud in one place only, the lettering. Stringing is warmer and more theatrical. Do not leak gold into the wiki or dusty pink into the React site, and do not carry stringing's glow back onto the personal pages.

**Key Characteristics:**
- Wiki: ink-on-pink, serif body, condensed Archivo headings, grid paper on hubs, flat.
- Personal: charcoal ground, wide Archivo, ruled lists instead of cards, gold for actions, links and state, flat.
- Stringing: charcoal ground, Outfit and DM Sans, gradient headings, rounded cards with a gold hover glow.
- The wiki follows the visitor's system setting (dark if none) with a toggle. The React site is dark only.

## Colors

The wiki palette is dusty-rose and plum on a warm off-white (light) or aubergine-black (dark). The site palette is neutral charcoal with a single saturated gold.

### Primary
- **Dusty Rose** (#8c4a67 light, #d4a0b7 dark): links, the current page, selection tint. The wiki's one accent.
- **Signal Gold** (#ffc105, hsl 45 100% 51%): the React site's only accent. On the personal pages: the primary button, link underlines, the current page, hover, focus, selection and the start-up card's rule. On stringing: also gradient headings and glows.

### Secondary
- **Plum** (#6f5666 light, #b494a5 dark): tertiary wiki text and chrome.

### Neutral
- **Notebook Paper** (#fbf6f8) and **Night Plum** (#1c181a): wiki page grounds.
- **Form-Header Pink** (#ead3de, dark #4a3540) with ink text (#2a1d24 / #ecd9e2): the band.
- **Ink Chip** (#3a2d34 on #f4d9e4; dark inverted): small labels such as course codes.
- **Rule Pink** (#e6d3dc) and **Pencil Gray** (#7d6b74): borders and secondary text.
- **Ink** (#231f20 light, #eadbe2 dark): wiki text.
- **Stage Black** (#0f0f11), **Card Charcoal** (#181819), **Hairline** (#2e2e30), **Off-White** (#f5f5f5), **Muted Silver** (#a1a1aa): the site's ground, surface, border, text and secondary text.

### Named Rules
**The Two Palettes Rule.** Dusty rose belongs to Melon Files, gold belongs to the React site. Neither crosses over.
**The Alpha Prep Exception.** `/alpha-prep` is a separate business with its own flyer's look: white ground, navy `#194b73`, gold `#d0a71e` (`#93750f` for text on white), Dosis lettering and the wolf. It is light, and everything is scoped under `.alpha` in `src/pages/alpha-prep/alpha-prep.css`. Its rules don't apply elsewhere, and the site's don't apply to it.
**The One Voice Rule.** Each system has exactly one accent; it is used for links, state and emphasis, not for decoration.
**The Text Stays White Rule.** On the personal pages a link in running text keeps the colour of the text around it, is marked by a gold underline, and turns gold on hover.

## Typography

**Wiki Display:** Archivo (500/700/800, condensed via `font-stretch` 70–90%)
**Wiki Body:** Source Serif 4, matched to the KaTeX math set in it
**Wiki Code:** JetBrains Mono
**Personal pages:** Archivo only. Display is 900 at `font-stretch: 125%`; large item names are bold at 112%; body text is normal width.
**Stringing:** Outfit (500–800, -0.02em) headings over DM Sans.

**Character:** The wiki sets Archivo condensed, like stamped form labels, beside a bookish serif that sits well with equations. The personal pages set the same family wide, so the two are related without looking alike.

### Hierarchy
- **Wiki Title** (800, clamp(2.2rem, 4.5vw, 3rem), 1.02, stretch 70%): note and hub titles.
- **Wiki H2** (800, 1.55rem, stretch 85%): section headings, followed by the trace motif.
- **Wiki H3** (700, 1.2rem, stretch 90%).
- **Wiki Body** (400, 1.0625rem / 1.7; 1rem on phones): prose capped at 40em.
- **Band** (700, 0.95rem, stretch 80%): crumbs and metadata.
- **Hero Lettering** (Archivo 900, 125%): SVG text stretched to the exact width of its box (`WideLine`), one line from 640px, two below.
- **Page Title** (`.display`: 2.25rem, 3.75rem from 640px, 4.5rem from 768px).
- **Item Name** (700, 112%: 1.5rem, 2.25rem from 768px): courses and projects.
- **Lede** (1.125rem to 1.5rem) and **Body** (1.125rem, muted silver, relaxed leading).
- **Meta** (0.875rem, muted): tags and short descriptions, written as plain text.
- **Stringing Headings** (Outfit 600–800, gradient gold).

### Named Rules
**The Measure Rule.** Prose in the wiki stays near 40em. Tables, code, figures and diagrams may use the full width.
**The No Eyebrow Rule.** On the personal pages a heading stands alone: no tracked capitals or monospace label above it.

## Layout

The wiki is a three-zone Quartz layout (explore sidebar, article, margin) with a 16px grid-paper ground on the home page and course hubs only. Notes use a 2px pink margin line on the left at widths over 800px. Below 800px body text drops to 1rem and chrome collapses to a top bar. The React site uses a centered container (1.5rem padding, 1280px at 2xl) and generous vertical sections.

**Personal pages:** content is left-aligned to the container, as is the header. Lists are ruled rows: a brighter rule (25% white) opens a list and hairlines separate its items. About and Projects share a 14rem label column beside the content from 768px; the course list uses a 9rem code column from 640px. The hero fills the screen from 1024px; below that the head's stage is sized from the width. **Stringing:** centered hero headings and card grids, with a faint 48px "court pattern" on its home hero.

## Elevation & Depth

**Wiki:** flat. Depth comes from the pink band, tone shifts, the margin rule, and a soft 6px halo ring on emphasis. Shadows are not a structural device.

**Personal pages:** flat. No shadows, glows or card surfaces; structure comes from rules, spacing and type size.

**Stringing:** layered glow. Cards sit on a charcoal gradient and gain a gold-tinted shadow on hover (`0 8px 32px -8px` at 15% gold); gold buttons glow softly at rest.

### Named Rules
**The Flat Wiki Rule.** No drop shadows on wiki surfaces at rest or hover.
**The Flat Personal Rule.** No glow, gradient or shadow on the personal pages.

## Shapes

Wiki: a 6px radius (`--melon-radius`), 4px for small elements, circles for the icon and vias. The band has rounded top corners only, like a form header. Personal pages: almost no boxes; the one button is 10px. Stringing: 12px (`--radius` 0.75rem) for cards, 10px and 8px for controls, and full pills for gold buttons.

## Components

### Band (wiki)
Pale pink strip (dark: plum) holding crumbs on the left and metadata on the right. Archivo 700 condensed, ink text, top corners rounded 6px. Links inside lose underlines; hover underlines.

### Chip (wiki)
Ink-on-pink inverted label (black ink chip in light mode, pink chip in dark), 6px radius. Used for course codes and tags.

### Links (wiki)
Underlined in a 45% rose, 1px thick, offset 0.2em. Hover deepens to full rose and 2px. Links inside drawn UI keep no underline.

### Diagram widgets (wiki)
React components in `wiki/components/` (Melon*.tsx, e.g. MelonCapInd, MelonOpAmp, MelonLogic) draw circuits and plots in the notebook's ink and rose. They are the signature feature.

### Button (personal)
Solid gold, dark bold text, 10px radius, no shadow. Hover turns it off-white. One per view: "View resume" on the home page, or "Go to the home page" on the 404.

### Links (personal, `.link`)
2px gold underline, offset 0.22em, text in the surrounding colour. No arrow icons.

### Ruled list (personal)
Courses, projects and About rows. A course row is one link: hover turns its code gold and underlines its name. Projects and About rows are not links as a whole.

### Hero and 3D head (personal)
"HEY, I'M ROCKY" in wide solid lettering with the head (`HeroHead`, three.js) overlapping its lower edge. The head follows the pointer and reacts to a click or a hold. With reduced motion it is a still image.

### Start-up card (personal)
`Intro`: the name in wide lettering over a gold rule, covering the home page on every page load (not on in-site navigation). It waits for the head (at least 1s, at most 2.5s), then wipes upward, the hero rises in and the head does a fast three-turn spin and is briefly dizzy. Skipped under reduced motion. This entrance is the one authored motion on the personal pages.

### Buttons (stringing)
- **Gold (`btn-gold`):** pill, 135° gold gradient, dark text, 600 weight, soft gold shadow, lifts 1px on hover.
- **Default/outline/ghost:** shadcn variants at `rounded-md`, gold focus ring.

### Cards (stringing)
`card-premium`: 12px radius, charcoal gradient, 1px hairline border; hover shifts the border to 40% gold with a glow.

### Navigation
Wiki: site icon (circular, rotates -20° on hover) plus condensed title, sidebar explorer, search. Personal: "Rocky Wang" at left and Resume, Melon Files, Projects, Stringing, About at right, with a gold underline on the current page; a menu button below 768px; transparent over the home hero until scrolled. Stringing: its own header with Services, Pricing, String Guide, About and a link back to rwangqz.ca.

## Do's and Don'ts

### Do:
- **Do** keep each system self-contained: rose and ink for Melon Files, gold on charcoal for the React site.
- **Do** scope personal-page styles under `.personal` in `src/index.css`, so stringing is unaffected.
- **Do** use the band for orientation on every wiki page, and the trace after H2s.
- **Do** keep wiki surfaces flat and radii at 6px.
- **Do** honor `prefers-reduced-motion`; diagram motion should teach, not decorate.

### Don't:
- **Don't** use gold in the wiki or dusty pink on the React site.
- **Don't** put cards, status pills, tag chips, icon tiles or scroll cues on the personal pages.
- **Don't** add drop shadows or glows to wiki surfaces.
- **Don't** put grid paper behind long-form notes; it is for hubs only.
- **Don't** feature the placeholder stringing stats (see PRODUCT.md).
