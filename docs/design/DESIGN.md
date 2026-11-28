# GASB 2027 — design direction

## Subject, audience, job

- **Subject:** the German Association for Synthetic Biology e.V. A non-profit run by volunteers
  (mostly PhD students and early-career scientists). It organises conferences, takes political
  positions, maps where synthetic biology happens in Germany, and explains the field.
- **Audience, in priority order:** students and early-career researchers who might join →
  PIs, founders and industry looking for the community → policymakers and press → the curious public.
- **Primary job:** make the German synbio community visible and easy to join. **Secondary job:**
  be the best plain-language explanation of synthetic biology in German and English.

## Brand constraints (fixed)

The logo is a rounded rectangle holding four slanted bands between two triangles: a strand
of DNA read as a stack of genetic parts, or a helix flattened into a construct. The colours run
diagonally from aubergine (bottom-left) to magenta (top-right). Both the colours and the
mark's geometry are kept exactly: `packages/brand/gasb-mark.svg` was rebuilt from the
original and matches it at IoU 0.98.

## Tokens

### Colour

| Token | Hex | Role |
|---|---|---|
| `magenta` | `#BB056B` | primary action, links, focus. Taken from the logo's top-right |
| `berry` | `#A0095D` | hover/pressed, secondary emphasis |
| `plum` | `#740F47` | dark accents, headings on tinted surfaces |
| `aubergine` | `#311A25` | dark sections, ink of the wordmark |
| `ink` | `#24121C` | body text: a brand-tinted near-black, not neutral grey |
| `paper` | `#FFFFFF` / `mist` `#F8F3F6` | page and alternate surface (cool pink-grey, never cream) |

Dark mode inverts onto aubergine (`#160A11` base) with magenta lifted to `#E2479A` for contrast.
The brand gradient is reserved for the mark and the helix: never a decorative wash behind content.

### Type

- **Albert Sans** (variable 100–900): one family for everything. Display sizes use weight 300 with
  tight tracking, an echo of the hairline GASB wordmark. UI and body use 400/500/600.
- **JetBrains Mono** only for literal sequence content (ATG…, part names). It is never used as decoration for labels.
- Scale (1.25, major third, 18px body): 14 · 16 · 18 · 22.5 · 28 · 35 · 44 · 55 · 69 · 86.
- Measure ≤ 70ch for prose; guide body 18–19px / 1.65.

### Geometry

- **The 13.5° slant.** The logo's bands rise at 13.5°. That angle is reused for section edges, image
  crops and the helix ribbon, so structure is drawn from the brand.
- **Radii follow hierarchy, not one value everywhere:** media frames take the mark's
  ratio (radius ≈ 4.5% of width, so they read as "the GASB box"); controls are 8px; chips are full pills.

## Layout concept

```
HOME
┌───────────────────────────────────────────────────────────────┐
│ [mark] GASB   About  Activities  Atlas  SynBio guide  News  … │ EN/DE  [Join]
├───────────────────────────────────────────────────────────────┤
│ We connect Germany's             ╱╱╱╱  helix ribbon built   │
│ synthetic biology community.    ╱╱╱╱   from the logo bands,  │
│ (light 300, 69–86px, left)     ╱╱╱╱    twists once on load    │
│ [Become a member] [What is synbio?]                           │
├───────────────────────────────────────────────────────────────┤
│ What we do: 4 rows, not 4 identical cards. Conferences ·      │
│ Politics · Atlas · Industry, each with a real artefact        │
├──────────────────────────────┬────────────────────────────────┤
│ Atlas teaser: map of Germany │ 53 labs · 5 master programmes  │
│ with lab dots (interactive)  │ city list, link to Atlas        │
├──────────────────────────────┴────────────────────────────────┤
│ Guide teaser (aubergine band): DBTL loop you can click        │
├───────────────────────────────────────────────────────────────┤
│ News (3)  │ Events (upcoming or latest)                        │
├───────────────────────────────────────────────────────────────┤
│ Membership: fees as a plain table, not "pricing cards"        │
└───────────────────────────────────────────────────────────────┘
```

Text is left-aligned throughout. Centred text is used only for very short closing calls to action.

## Principles

1. **One memorable thing: the helix ribbon.** The logo's bands extend into a ribbon that twists like
   a double helix. It assembles once on the home page, then becomes the reading-progress
   indicator in the guide. Everything else stays quiet.
2. **Real artefacts over decoration.** Maps from real lab coordinates, the conference archive,
   actual fee amounts, actual keynote speakers. No stock DNA photos and no gradient blobs.
3. **Structure encodes meaning.** Numbering appears only where content is a sequence (guide
   chapters, DBTL steps, timeline years). There are no eyebrow labels above every heading.
4. **Motion answers people.** The page-load moment is the helix; every other animation responds to
   a click, drag or scroll in the interactive guide. `prefers-reduced-motion` is respected everywhere.
5. **Bilingual by construction.** Every string is EN/DE; German compounds get `hyphens: auto`.

## Review against the generic defaults

- *Cream + serif + terracotta?* No: white and cool mist with the brand magenta.
- *Near-black + one acid accent?* Dark mode is aubergine-tinted, and the accent is the brand's own.
- *SaaS card kit?* Activities use rows with artefacts, membership uses a table, team uses
  portrait grids. Radii vary by role.
- *Template chrome* (caps eyebrows, `·` meta strings, `→` on every link, mono labels)? Avoided. Mono
  is reserved for real sequences, and arrows only appear on links that leave the site (↗).
- **Revision made:** the first draft used a big-number "stats strip" (53 labs / 22 years / …) under the
  hero, which is the default hero treatment. It was replaced by the Atlas map, where those numbers
  appear in context as dots on Germany.
