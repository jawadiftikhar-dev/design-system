# Design direction

Recorded before implementation, per the workspace design workflow.

## Brief

A design-system documentation site for developers and designers who need to
know exactly what a component does, which token drives it, and whether it is
accessible. The one action: move from "what is this?" to a live example or a
props table. Emotional register: precise, warm, confident - a printed specimen
catalogue rather than a marketing landing page. Proof available: real
components, measured contrast, token values, tests.

## Three directions considered

### 1. Specimen (chosen)

- **Concept:** a technical type-specimen catalogue. The documentation itself is
  the artifact.
- **Lineage:** Swiss editorial layout, industrial catalogues, library index
  cards.
- **Type:** Instrument Serif for display (page titles, big statements), Inter
  Tight for UI and body, JetBrains Mono for annotations and code.
- **Palette:** warm paper neutrals, ink, indigo brand, semantic accents used
  sparingly. Dark mode is a warm-black gallery, not an inverted filter.
- **Grid:** 3-column documentation frame - index rail (sidebar), reading column
  (max 760px), marginal notes (TOC). Hairline rules instead of card shadows.
- **Navigation:** a persistent index with grouped sections and mono labels;
  prev/next at the end of each page; command-palette search.
- **Hero:** oversized serif thesis ("Every decision, written down.") beside a
  live specimen plate made of the system's own materials (swatches, Aa, spacing
  bars).
- **Motion:** functional only - 120-320ms fades and lifts, reduced-motion
  aware.
- **Risk:** serif display can read as decorative if overused; kept to titles and
  statement moments only.

### 2. Instrument

- **Concept:** a dark, precision developer console.
- **Type:** Geist-style grotesque + IBM Plex Mono.
- **Palette:** graphite, phosphor green, blue focus.
- **Grid:** full-width command surface with a docked inspector.
- **Navigation:** command bar first; keyboard shortcuts everywhere.
- **Hero:** a live token inspector with editable values.
- **Risk:** every dev-tool site looks like this; low warmth, low differentiation.

### 3. Atelier

- **Concept:** a museum wall for a design system, cream and ornamental.
- **Type:** Fraunces + Söhne-like grotesque.
- **Palette:** bone, oxblood, gold.
- **Grid:** generous centered gallery plates.
- **Navigation:** a horizontal contents bar with chapter numbers.
- **Hero:** a framed specimen with an engraved caption.
- **Risk:** beautiful but slow to use; poor information density for docs.

## Decision

**Specimen.** It is the only direction where the form (a documented catalogue)
and the content (a design system) are the same idea. Instrument is too generic
for this category; Atelier sacrifices usability. Specimen keeps the warmth of
the existing brand while adding a distinctive editorial voice.

## Identity

- **Mark:** three descending bars - a scale/progression motif (16 / 11 / 6 at
  three different colors). Simple enough for a favicon, meaningful for a system
  built on scales.
- **Wordmark:** "Design System" in Inter Tight semibold, with a mono version
  tag.
- **Type system:** 3 families, each with one job. Display is never used below
  24px. Mono is never used for long body copy.
- **Color:** warm neutral ramp (paper to warm black) + indigo brand + sky
  secondary + four semantic hues with separate dark-theme values.
- **Signature details:** mono annotations with a leading rule, numbered
  sections, hairline section dividers, dotted specimen canvases, and a footer
  that is a full sitemap rather than a newsletter stub.

## Token plan

- **Color:** raw palette in `tokens.json`; semantic aliases (`--bg-canvas`,
  `--text-primary`, `--accent-text`, ...) live in `tokens.css` and are the only
  colors components use.
- **Type:** fluid display sizes (`clamp`) for h1/hero; fixed rem steps for UI.
- **Space:** 12 steps on a 4px rhythm.
- **Shape:** 6 radii; radius is a function of surface size.
- **Elevation:** 5 shadows; one step per layer.
- **Motion:** 3 durations, 2 easings; transform/opacity only.

## Layout rules

- Docs pages: sidebar 264px / content 760px / TOC 220px, max page 1440px.
- Content column never exceeds 760px; prose never exceeds 68ch.
- Breakpoints: 1280 (TOC out), 960 (sidebar becomes a drawer), 640 (padding and
  heading scale down).
- Every page has one focal point (the h1) and one next action (prev/next or a
  live example).
