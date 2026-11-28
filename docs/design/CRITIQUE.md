# Design critique: GASB 2027 (first full pass)

Reviewed from screenshots of the home page (desktop EN, desktop DE dark, mobile 390 px),
a guide chapter, the DBTL module, the team page and the CMS admin.

## Overall impression

The site reads as one system: the helix ribbon, the strand dividers and the SBOL glyphs all come
from the same slanted-band geometry as the logo, so the brand is carried by structure rather
than gradient decoration. The biggest opportunity was on small screens, where the hero lost its
balance.

## Usability

| Finding | Severity | Recommendation / status |
|---|---|---|
| On mobile the hero helix took ~400 px between the CTAs and the content | 🟡 Moderate | Reduced to 14 rem on phones (fixed) |
| German hero headline wrapped to five lines at 14ch | 🟡 Moderate | Measure widened to 18ch for DE (fixed) |
| Join button and language switch are inside the menu on phones | 🟢 Minor | Acceptable: both are the first items in the sheet |
| Old site URLs | 🟢 Minor | 196 redirects via `_redirects` + static fallbacks (done) |

## Visual hierarchy

- **First look:** the light 300-weight headline, then the ribbon. Correct: the mission comes before the motif.
- **Reading flow:** hero → what we do → Atlas map → guide band (aubergine) → news/events → membership. Alternating
  surfaces (white, mist, aubergine) separate sections without hairline clutter.
- **Emphasis:** a single magenta primary action per section, with secondary actions as outlines.

## Consistency

| Element | Issue | Status |
|---|---|---|
| Logo subtitle | German subtitle hyphenated ("Syntheti-sche") | `hyphens: none` (fixed) |
| Atlas teaser map | city labels collided with neighbouring dots (Jülich/Aachen) | collision boxes now include marker halos; only cities with ≥2 labs are labelled (fixed) |
| Meta separators | "·" joined meta strings in a few places | replaced by line breaks or commas |
| Icons in `.astro` files | lucide-react dropped `class` | switched to `@lucide/astro` (fixed) |

## Accessibility

- **Contrast (WCAG):** primary on white 6.3:1; muted text on white 6.8:1; ink 17.8:1; dark-mode
  primary 5.2:1, link 6.7:1. All pass AA for body text.
- **Targets:** buttons ≥ 36 px tall (most 44–48 px); chips 36 px.
- **Keyboard:** all guide modules use real buttons/radios/tabs with `aria-pressed`/`aria-selected`;
  Atlas markers are focusable buttons mirrored by a list; regulation pathfinder moves focus to each new question.
- **Motion:** only the one-time CSS ribbon assembly runs without input; everything else answers
  a click, drag or scroll. `prefers-reduced-motion` disables it.

## What works well

- Brand-derived signature (ribbon → reading strand → list bullets → key-idea markers) without stock imagery.
- Real artefacts carry the pages: the lab map, the conference archive, fee table and party positions.
- The guide's honesty markers (analogy limits, maturity badges, dated legal status) are visible design elements.

## Next priorities

1. **Photography:** commission a small set of real event photos. Several news posts only have
   screenshots or flyers, which weaken the cards.
2. **Glossary tooltips** inside chapter text (definitions on hover/focus) — planned in the research brief.
3. **Per-chapter OG images** generated at build time from the chapter title + strand motif.
