# gasb.de crawl

A complete, reproducible snapshot of everything publicly reachable on https://gasb.de,
captured as clean **JSON** (for seeding the CMS) and **Markdown** (for humans and diffing).

```bash
bun run crawl            # step 1 → data/crawl/raw  (REST API, sitemaps, HTML, media)
bun run crawl:transform  # step 2 → data/crawl/json + data/crawl/markdown + INDEX.md
```

See [INDEX.md](./INDEX.md) for the full inventory (pages, posts, events, people, labs, …).

## How it was captured

The old site is WordPress + Divi + TranslatePress (EN with a full `/de/` translation),
Modern Events Calendar, Interactive Geo Maps and WP Job Manager. The crawler combines:

| Source | What it gives us |
|---|---|
| WP REST API (`/wp-json/wp/v2/*`) | IDs, dates, authors, categories, tags, featured images, media library with alt text + sizes |
| XML sitemaps (Rank Math) | canonical list of indexable URLs + `lastmod` |
| Rendered HTML (BFS over every internal link, EN + DE) | the actual content — Divi stores pages as shortcodes, so only rendered HTML is reliable |
| schema.org JSON-LD on event pages | machine-readable start/end dates, offers URL |
| `iMapsData` JS blob on the Master Atlas page | map marker coordinates |
| `/wp-content/uploads` | every referenced image, PDF and video (975 files) |

Divi modules are parsed into typed blocks (`richText`, `image`, `button`, `blurb`, `person`,
`toggle`, `tabs`, `slider`, `cta`, `pricing`, `hero`, `countdown`, `social`, `postGrid`, …) so
structure survives — not just text.

## Layout

```
data/crawl/
├── INDEX.md                 inventory
├── json/
│   ├── site.json            identity, nav menus, footer, socials, contact
│   ├── pages.json           34 pages × (en, de) with blocks + markdown + SEO
│   ├── posts.json           22 news posts × (en, de)
│   ├── events.json          29 events × (en, de) with ISO dates
│   ├── conferences.json     GASB I (2017) → GASB 2022 conference history
│   ├── team.json            steering committee (9) + advisory board (15)
│   ├── labs.json            53 SynBio labs in Germany (PI, institute, city, bio)
│   ├── master-programs.json 5 master programmes (+ map markers)
│   ├── media.json           531 media-library items
│   ├── taxonomies.json      categories, tags, event categories, authors
│   ├── redirects.json       194 old URL → new route 301s (EN + DE)
│   └── archives.json        listing pages that were not migrated as content
├── markdown/{en,de}/{pages,posts,events,datasets}/*.md
└── raw/                     (git-ignored except api/ + sitemaps/) — regenerate with `bun run crawl`
```

## Data-quality findings on the old site

These were found while crawling and are either fixed in the migration or worth an editor's look:

1. **Advisory board links are copy-pasted.** Kathrin Brenker, Patrick Rose, Max Lebeau and
   Steffen Lindner all link to Anke Becker's lab page. The migration keeps only the first use.
2. **Duplicate content for desktop/mobile.** Divi renders several sections twice (e.g. on
   *Activities & Events*) and hides one per breakpoint. The new site has one responsive version.
3. **Imprint typo:** "Dominic Wiebach" is listed as responsible for content. This is most likely
   Dominic Schirmer (Vice President). Please verify before go-live.
4. **Stale details:** footer says "Copyright 2023"; mobile menu links to *GCSB 2024*;
   *Biosecurity & Biosafety* points to an "Under Construction" page.
5. **13 broken internal links (404):** `/steering-committee/`, `/gasb6-abstract/`,
   `/gasb6-schedule/`, `/igmap/masteratlas/` and a malformed relative link on the Master Atlas page.
6. **Empty features:** the job board has 0 listings, *Lab List* is an empty page, the shop is empty.
7. **Typos in copy:** "gropus", "preperations", "reasearch", "Gemany", "weather" (→ whether),
   "Trough" (→ Through), "payed" (→ paid). These are fixed in the seeded CMS content.
