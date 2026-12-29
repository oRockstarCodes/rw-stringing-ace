---
name: rwangqz.ca
description: One name, three surfaces: Melon Files (a dusty-pink lab-notebook wiki), the instrument-faceplate personal pages, and RW Stringing's glowing gold pages.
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
  panel-graphite: "#24262a"
  panel-well: "#1b1c1f"
  panel-rule: "#46494f"
  panel-ink: "#e8e6df"
  panel-muted: "#b9b7ae"
  panel-amber: "#ffb000"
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
    fontFamily: "Saira, system-ui, sans-serif"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  personal-body:
    fontFamily: "Saira, system-ui, sans-serif"
    fontWeight: 400
  personal-figures:
    fontFamily: "Share Tech Mono, monospace"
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
    backgroundColor: "{colors.panel-amber}"
    textColor: "{colors.panel-graphite}"
    rounded: "0px"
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

rwangqz.ca has three surfaces. **Melon Files** (`/melon-files/*`, Quartz, `wiki/custom.scss`) is an engineering pad made public: black ink on dusty pink, grid paper behind hubs, form-header bands that say where you are, a ruled pink margin down every note, and section headings that run out into a short trace ending at a via. Each course is drawn the way its subject draws things (circuits, logic, timing). **The personal pages** (`/`, `/about`, `/projects` and the 404) are an instrument faceplate: matte graphite, printed off-white legends, ruled lines and one amber, with the 3D head in a framed window. **RW Stringing** (`/stringing/*`) keeps the earlier gold-accented stage with soft glows and gradient headings.

The wiki is deliberately precise and quiet: flat surfaces, a 6px radius, depth by tone and rule rather than shadow, and motion reserved for diagrams that teach. The personal pages are just as flat, dark and square. Stringing is warmer and more theatrical. Do not leak amber or gold into the wiki or dusty pink into the React site, and do not carry stringing's glow back onto the personal pages.

**Key Characteristics:**
- Wiki: ink-on-pink, serif body, condensed Archivo headings, grid paper on hubs, flat.
- Personal: graphite ground, Saira with monospaced figures, ruled lists instead of cards, amber for actions, links and state, square corners, flat.
- Stringing: charcoal ground, Outfit and DM Sans, gradient headings, rounded cards with a gold hover glow.
- The wiki follows the visitor's system setting (dark if none) with a toggle. The React site is dark only.

## Colors

The wiki palette is dusty-rose and plum on a warm off-white (light) or aubergine-black (dark). The personal pages are matte graphite with one amber. Stringing is neutral charcoal with a saturated gold.

### Primary
- **Dusty Rose** (#8c4a67 light, #d4a0b7 dark): links, the current page, selection tint. The wiki's one accent.
- **Signal Gold** (#ffc105, hsl 45 100% 51%): stringing's accent, including gradient headings and glows.
- **Readout Amber** (#ffb000, hsl 41 100% 50%): the personal pages' only accent: the primary button, navigation, the current project's name, row numbers, course codes, the status line, link underlines, focus and selection.

### Secondary
- **Plum** (#6f5666 light, #b494a5 dark): tertiary wiki text and chrome.

### Neutral
- **Notebook Paper** (#fbf6f8) and **Night Plum** (#1c181a): wiki page grounds.
- **Form-Header Pink** (#ead3de, dark #4a3540) with ink text (#2a1d24 / #ecd9e2): the band.
- **Ink Chip** (#3a2d34 on #f4d9e4; dark inverted): small labels such as course codes.
- **Rule Pink** (#e6d3dc) and **Pencil Gray** (#7d6b74): borders and secondary text.
- **Ink** (#231f20 light, #eadbe2 dark): wiki text.
- **Stage Black** (#0f0f11), **Card Charcoal** (#181819), **Hairline** (#2e2e30), **Off-White** (#f5f5f5), **Muted Silver** (#a1a1aa): stringing's ground, surface, border, text and secondary text.
- **Graphite** (#24262a), **Display Well** (#1b1c1f), **Panel Rule** (#46494f), **Legend White** (#e8e6df), **Legend Grey** (#b9b7ae): the personal pages' ground, the status line and head window, hairlines, text and secondary text.

### Named Rules
**The Two Palettes Rule.** Dusty rose belongs to Melon Files; amber and gold belong to the React site. Neither family crosses over.
**The Alpha Prep Exception.** `/alpha-prep` is a separate business with its own flyer's look: white ground, navy `#194b73`, gold `#d0a71e` (`#93750f` for text on white), Dosis lettering and the wolf. It is light, and everything is scoped under `.alpha` in `src/pages/alpha-prep/alpha-prep.css`. Its rules don't apply elsewhere, and the site's don't apply to it.
**The One Voice Rule.** Each system has exactly one accent; it is used for links, state and emphasis, not for decoration.
**The Text Stays White Rule.** On the personal pages a link in running text keeps the colour of the text around it, is marked by an amber underline, and turns amber on hover. Links that stand alone (navigation, contact links) are amber.

## Typography

**Wiki Display:** Archivo (500/700/800, condensed via `font-stretch` 70–90%)
**Wiki Body:** Source Serif 4, matched to the KaTeX math set in it
**Wiki Code:** JetBrains Mono
**Personal pages:** Saira. Display is 800 at `font-stretch: 125%`; item names are 600 to 700 at normal width. Share Tech Mono (`.num`) sets dates, row numbers, course codes and the status line.
**Stringing:** Outfit (500–800, -0.02em) headings over DM Sans.

**Character:** The wiki sets Archivo condensed, like stamped form labels, beside a bookish serif that sits well with equations. The personal pages use Saira, squared like instrument lettering.

### Hierarchy
- **Wiki Title** (800, clamp(2.2rem, 4.5vw, 3rem), 1.02, stretch 70%): note and hub titles.
- **Wiki H2** (800, 1.55rem, stretch 85%): section headings, followed by the trace motif.
- **Wiki H3** (700, 1.2rem, stretch 90%).
- **Wiki Body** (400, 1.0625rem / 1.7; 1rem on phones): prose capped at 40em.
- **Band** (700, 0.95rem, stretch 80%): crumbs and metadata.
- **Hero Name** (`.display`: 3.75rem, 4.5rem from 640px, 6rem from 1280px).
- **Page Title** (`.display`: 2.25rem, 3.75rem from 640px, 4.5rem from 768px).
- **Section Legend** (600, 1.125rem) under a bright rule.
- **Item Name** (600: 1.25rem; the current project 700 at 1.875rem, 2.25rem from 768px).
- **Lede** (1.25rem) and **Body** (1rem, relaxed leading).
- **Meta** (0.875rem, muted): tags and short descriptions, written as plain text.
- **Stringing Headings** (Outfit 600–800, gradient gold).

### Named Rules
**The Measure Rule.** Prose in the wiki stays near 40em. Tables, code, figures and diagrams may use the full width.
**The No Eyebrow Rule.** On the personal pages a heading stands alone: no tracked capitals or monospace label above it.

## Layout

The wiki is a three-zone Quartz layout (explore sidebar, article, margin) with a 16px grid-paper ground on the home page and course hubs only. Notes use a 2px pink margin line on the left at widths over 800px. Below 800px body text drops to 1rem and chrome collapses to a top bar. The React site uses a centered container (1.5rem padding, 1280px at 2xl) and generous vertical sections.

**Personal pages:** content is left-aligned to the container, as is the header. A section opens with a bright rule and its name, and hairlines separate its rows. Experience, leadership and education rows are number, entry, date (the date moves under the entry below 768px). The home page runs engineering first: current project, skills, education, experience (coaching last), leadership, certifications, Melon Files, other ventures. The hero is two columns from 1024px (name and contacts, then the head window) and stacks below that. **Stringing:** centered hero headings and card grids, with a faint 48px "court pattern" on its home hero.

## Elevation & Depth

**Wiki:** flat. Depth comes from the pink band, tone shifts, the margin rule, and a soft 6px halo ring on emphasis. Shadows are not a structural device.

**Personal pages:** flat. No shadows, glows or card surfaces; the status line and the head window are sunk wells with a hairline border. Structure comes from rules, spacing and type size.

**Stringing:** layered glow. Cards sit on a charcoal gradient and gain a gold-tinted shadow on hover (`0 8px 32px -8px` at 15% gold); gold buttons glow softly at rest.

### Named Rules
**The Flat Wiki Rule.** No drop shadows on wiki surfaces at rest or hover.
**The Flat Personal Rule.** No glow, gradient or shadow on the personal pages.

## Shapes

Wiki: a 6px radius (`--melon-radius`), 4px for small elements, circles for the icon and vias. The band has rounded top corners only, like a form header. Personal pages: square corners throughout. Stringing: 12px (`--radius` 0.75rem) for cards, 10px and 8px for controls, and full pills for gold buttons.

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
Solid amber, dark semibold text, square, no shadow. Hover turns it off-white. One per view: "View my work" on the home page, or "Go to the home page" on the 404.

### Links (personal, `.link`)
2px amber underline, offset 0.22em, text in the surrounding colour unless the link stands alone. No arrow icons.

### Ruled list (personal)
Experience, leadership, education, skills, courses, projects and About rows. A course row is one link that underlines its name on hover. Other rows are not links as a whole.

### Hero and 3D head (personal)
The name set large beside the head (`HeroHead`, three.js) in a framed window, with a status line naming the current work. The head follows the pointer and reacts to a click or a hold. With reduced motion it is a still image. The current project below carries a boxed signal path from electrodes to reading.

### Start-up card (personal)
`Intro`: the name in wide lettering over an amber rule, covering the home page on every page load (not on in-site navigation). It waits for the head (at least 1s, at most 2.5s), then wipes upward, the hero rises in and the head does a fast three-turn spin and is briefly dizzy. Skipped under reduced motion. This entrance is the one authored motion on the personal pages.

### Buttons (stringing)
- **Gold (`btn-gold`):** pill, 135° gold gradient, dark text, 600 weight, soft gold shadow, lifts 1px on hover.
- **Default/outline/ghost:** shadcn variants at `rounded-md`, gold focus ring.

### Cards (stringing)
`card-premium`: 12px radius, charcoal gradient, 1px hairline border; hover shifts the border to 40% gold with a glow.

### Navigation
Wiki: site icon (circular, rotates -20° on hover) plus condensed title, sidebar explorer, search. Personal: "Rocky Wang" at left and Work, Melon Files, Projects, Stringing, About at right in amber, with an underline on the current page; a menu button below 768px. Stringing: its own header with Services, Pricing, String Guide, About and a link back to rwangqz.ca.

## Do's and Don'ts

### Do:
- **Do** keep each system self-contained: rose and ink for Melon Files, amber on graphite for the personal pages, gold on charcoal for stringing.
- **Do** scope personal-page styles under `.personal` in `src/index.css`, so stringing is unaffected.
- **Do** use the band for orientation on every wiki page, and the trace after H2s.
- **Do** keep wiki surfaces flat and radii at 6px.
- **Do** honor `prefers-reduced-motion`; diagram motion should teach, not decorate.

### Don't:
- **Don't** use amber or gold in the wiki or dusty pink on the React site.
- **Don't** put rounded cards, status pills, tag chips, icon tiles, gradients or scroll cues on the personal pages.
- **Don't** add drop shadows or glows to wiki surfaces.
- **Don't** put grid paper behind long-form notes; it is for hubs only.
- **Don't** feature the placeholder stringing stats (see PRODUCT.md).
