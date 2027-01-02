---
name: rwangqz.ca
description: One name, three surfaces: Melon Files (a dusty-pink lab-notebook wiki), the Apple-style personal pages, and RW Stringing's glowing gold pages.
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
  page-black: "#000000"
  page-card: "#161618"
  page-rule: "#313135"
  page-ink: "#f5f5f7"
  page-muted: "#a6a6ad"
  page-blue: "#2997ff"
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
    fontFamily: "-apple-system, Inter, system-ui, sans-serif"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.045em"
  personal-body:
    fontFamily: "-apple-system, Inter, system-ui, sans-serif"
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
    backgroundColor: "{colors.page-blue}"
    textColor: "{colors.page-black}"
    rounded: "9999px"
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

rwangqz.ca has three surfaces. **Melon Files** (`/melon-files/*`, Quartz, `wiki/custom.scss`) is an engineering pad made public: black ink on dusty pink, grid paper behind hubs, form-header bands that say where you are, a ruled pink margin down every note, and section headings that run out into a short trace ending at a via. Each course is drawn the way its subject draws things (circuits, logic, timing). **The personal pages** (`/`, `/about`, `/projects` and the 404) are a dark product page in the manner of apple.com: black, blue for actions, a colour sweep on headlines, big centred headlines, full-width bands and the unframed 3D head. **RW Stringing** (`/stringing/*`) keeps the earlier gold-accented stage with soft glows and gradient headings.

The wiki is deliberately precise and quiet: flat surfaces, a 6px radius, depth by tone and rule rather than shadow, and motion reserved for diagrams that teach. The personal pages are dark and animated, with large tinted tiles. Stringing is warmer and more theatrical. Do not leak blue or gold into the wiki or dusty pink into the React site, and do not carry stringing's glow back onto the personal pages.

**Key Characteristics:**
- Wiki: ink-on-pink, serif body, condensed Archivo headings, grid paper on hubs, flat.
- Personal: black ground, system face, centred headlines, gradient sweeps, tinted rounded tiles, blue for actions, motion throughout.
- Stringing: charcoal ground, Outfit and DM Sans, gradient headings, rounded cards with a gold hover glow.
- The wiki follows the visitor's system setting (dark if none) with a toggle. The React site is dark except Alpha Prep, which is light.

## Colors

The wiki palette is dusty-rose and plum on a warm off-white (light) or aubergine-black (dark). The personal pages are black with blue actions and coloured tints. Stringing is neutral charcoal with a saturated gold.

### Primary
- **Dusty Rose** (#8c4a67 light, #d4a0b7 dark): links, the current page, selection tint. The wiki's one accent.
- **Signal Gold** (#ffc105, hsl 45 100% 51%): stringing's accent, including gradient headings and glows.
- **Blue** (#2997ff): the personal pages' action colour: primary button, text links, focus and selection. Headlines marked `.sweep` run blue, violet, pink, orange; tiles take a tint from `HUES` in `components/personal/hue.ts`.

### Secondary
- **Plum** (#6f5666 light, #b494a5 dark): tertiary wiki text and chrome.

### Neutral
- **Notebook Paper** (#fbf6f8) and **Night Plum** (#1c181a): wiki page grounds.
- **Form-Header Pink** (#ead3de, dark #4a3540) with ink text (#2a1d24 / #ecd9e2): the band.
- **Ink Chip** (#3a2d34 on #f4d9e4; dark inverted): small labels such as course codes.
- **Rule Pink** (#e6d3dc) and **Pencil Gray** (#7d6b74): borders and secondary text.
- **Ink** (#231f20 light, #eadbe2 dark): wiki text.
- **Stage Black** (#0f0f11), **Card Charcoal** (#181819), **Hairline** (#2e2e30), **Off-White** (#f5f5f5), **Muted Silver** (#a1a1aa): stringing's ground, surface, border, text and secondary text.
- **Black**, **Card** (#161618), **Rule** (#313135), **Ink** (#f5f5f7), **Muted** (#a6a6ad): the personal pages.

### Named Rules
**The Melon Box Exception (trial).** Each course box on the home page wears the wiki's dark palette, fonts, grid paper (`.melon-course` in `src/index.css`) and its course header's 3D drawing (`CourseScene.tsx`), green for ECE courses.
**Also running (trial).** Each box wears its own site's colours, type and hero picture (`VentureCard.tsx`).
**Plain look (trial).** On the personal pages: IBM Plex Sans, flat black, blue for actions, with blue, amber and green taking turns on labels, dots, dates and titles, left-aligned, no gradient text or colour washes. This replaces the gradient, per-card colour and system-font rules above; course and "Also running" boxes keep their own themes.
**Zigzag (trial).** The home page is asymmetrical: headings alternate sides, rows split into uneven widths that swap sides and fill the full width, and tiles differ in size and shape.
**Circuit board (trial).** Faint fixed PCB traces (`src/assets/pcb.svg`) sit behind the personal pages, replacing the flat black.
**The Two Palettes Rule.** Dusty rose belongs to Melon Files; blue and the headline sweep to the personal pages; gold to stringing. Neither family crosses over.
**The Alpha Prep Exception.** `/alpha-prep` is a separate business with its own flyer's look: white ground, navy `#194b73`, gold `#d0a71e` (`#93750f` for text on white), Dosis lettering and the wolf. It is light, and everything is scoped under `.alpha` in `src/pages/alpha-prep/alpha-prep.css`. Its rules don't apply elsewhere, and the site's don't apply to it.
**The One Voice Rule.** Each system has exactly one accent; it is used for links, state and emphasis, not for decoration.
**The Link Rule.** A link in running text keeps the colour of the text around it with a blue underline; a link that stands alone is blue and ends in ›.

## Typography

**Wiki Display:** Archivo (500/700/800, condensed via `font-stretch` 70–90%)
**Wiki Body:** Source Serif 4, matched to the KaTeX math set in it
**Wiki Code:** JetBrains Mono
**Personal pages:** the system face (Inter off Apple devices). Display is 800 with tight tracking; figures use `tabular-nums` (`.num`).
**Stringing:** Outfit (500–800, -0.02em) headings over DM Sans.

**Character:** The wiki sets Archivo condensed, like stamped form labels, beside a bookish serif that sits well with equations. The personal pages use one grotesque at large sizes.

### Hierarchy
- **Wiki Title** (800, clamp(2.2rem, 4.5vw, 3rem), 1.02, stretch 70%): note and hub titles.
- **Wiki H2** (800, 1.55rem, stretch 85%): section headings, followed by the trace motif.
- **Wiki H3** (700, 1.2rem, stretch 90%).
- **Wiki Body** (400, 1.0625rem / 1.7; 1rem on phones): prose capped at 40em.
- **Band** (700, 0.95rem, stretch 80%): crumbs and metadata.
- **Hero Name** (`.display`, clamp(3.5rem, 10vw, 8rem), 700).
- **Page Title** (`.display`: 2.25rem, 3.75rem from 640px, 4.5rem from 768px).
- **Section Heading** (`.display`, centred, 2.25rem, 3.75rem from 768px).
- **Item Name** (600, 1.25rem to 1.5rem).
- **Lede** (1.25rem) and **Body** (1rem, relaxed leading).
- **Meta** (0.875rem, muted): tags and short descriptions, written as plain text.
- **Stringing Headings** (Outfit 600–800, gradient gold).

### Named Rules
**The Measure Rule.** Prose in the wiki stays near 40em. Tables, code, figures and diagrams may use the full width.
**The No Eyebrow Rule.** On the personal pages a heading stands alone: no tracked capitals or monospace label above it.

## Layout

The wiki is a three-zone Quartz layout (explore sidebar, article, margin) with a 16px grid-paper ground on the home page and course hubs only. Notes use a 2px pink margin line on the left at widths over 800px. Below 800px body text drops to 1rem and chrome collapses to a top bar. The React site uses a centered container (1.5rem padding, 1280px at 2xl) and generous vertical sections.

**Personal pages:** centred. Hero stacks name, line, actions, then the head. Sections have a centred heading over rounded tiles (max 64rem). The hero and current project sit on drifting colour (`.aura`); Melon Files and the footer are card-grey bands. Order: current project, skills, education, experience, leadership, certifications, Melon Files, other ventures.

## Elevation & Depth

**Wiki:** flat. Depth comes from the pink band, tone shifts, the margin rule, and a soft 6px halo ring on emphasis. Shadows are not a structural device.

**Personal pages:** depth from tone, a faint fixed colour wash behind every personal page, tinted tiles and soft colour behind the hero and current project. Tiles (`.glow`) have a 1px tinted ring and a light that follows the pointer. The 48px header is translucent and blurred once scrolled.

**Stringing:** layered glow. Cards sit on a charcoal gradient and gain a gold-tinted shadow on hover (`0 8px 32px -8px` at 15% gold); gold buttons glow softly at rest.

### Named Rules
**The Flat Wiki Rule.** No drop shadows on wiki surfaces at rest or hover.
**The Personal Motion Rule.** CSS animation on the personal pages sits inside `prefers-reduced-motion: no-preference`; GSAP effects return early under reduced motion.

## Shapes

Wiki: a 6px radius (`--melon-radius`), 4px for small elements, circles for the icon and vias. The band has rounded top corners only, like a form header. Personal pages: 1.5rem to 1.75rem tiles, full pills for the primary button. Stringing: 12px (`--radius` 0.75rem) for cards, 10px and 8px for controls, and full pills for gold buttons.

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
Solid blue pill, black text. Other actions are blue text links ending in ›.

### Links (personal, `.link`)
2px blue underline, offset 0.22em, text in the surrounding colour.

### Ruled list (personal)
Experience and leadership are ruled lines inside a grey card; everything else is a tile.

### Hero and 3D head (personal)
The name centred, with the unframed head (`HeroHead`, three.js) below. The head follows the pointer and reacts to a click or a hold. With reduced motion it is a still image. Each project is one clickable card with a short bulleted list, opening `/projects/<slug>`.

### Start-up card (personal)
`Intro`: the name in wide lettering over a blue rule, covering the home page on every page load (not on in-site navigation). It waits for the head (at least 1s, at most 2.5s), then wipes upward, the hero rises in and the head does a fast three-turn spin and is briefly dizzy. Skipped under reduced motion. Below the hero, blocks marked `data-reveal` rise in on scroll, tiles one after another.

### Buttons (stringing)
- **Gold (`btn-gold`):** pill, 135° gold gradient, dark text, 600 weight, soft gold shadow, lifts 1px on hover.
- **Default/outline/ghost:** shadcn variants at `rounded-md`, gold focus ring.

### Cards (stringing)
`card-premium`: 12px radius, charcoal gradient, 1px hairline border; hover shifts the border to 40% gold with a glow.

### Navigation
Wiki: site icon (circular, rotates -20° on hover) plus condensed title, sidebar explorer, search. Personal: "Rocky Wang" at left and Melon Files, Projects, Stringing, About at right in small type, the current page darker and bold; a menu button below 768px. Stringing: its own header with Services, Pricing, String Guide, About and a link back to rwangqz.ca.

## Do's and Don'ts

### Do:
- **Do** keep each system self-contained: rose and ink for Melon Files, blue on black for the personal pages, gold on charcoal for stringing.
- **Do** scope personal-page styles under `.personal` in `src/index.css`, so stringing is unaffected.
- **Do** use the band for orientation on every wiki page, and the trace after H2s.
- **Do** keep wiki surfaces flat and radii at 6px.
- **Do** honor `prefers-reduced-motion`; diagram motion should teach, not decorate.

### Don't:
- **Don't** use blue or gold in the wiki or dusty pink on the React site.
- **Don't** put status pills, tag chips, icon tiles or scroll cues on the personal pages.
- **Don't** add drop shadows or glows to wiki surfaces.
- **Don't** put grid paper behind long-form notes; it is for hubs only.
- **Don't** feature the placeholder stringing stats (see PRODUCT.md).
