# GASB 2027

The next website of the **German Association for Synthetic Biology (GASB e.V.)**: a bilingual
(EN/DE) static site built with **Astro, React, shadcn/ui, Tailwind CSS and TypeScript**, a
**Payload CMS** for editors, and an interactive guide, **“What is synthetic biology?”**.

Everything on the old gasb.de was crawled, cleaned and migrated: 22 news posts, 29 events,
7 conference editions, 25 people, 53 labs, 5 master's programmes, legal pages and 196 redirects.

| | |
|---|---|
| Website | `apps/web`: Astro 7 · React 19 islands · Tailwind 4 · shadcn/ui · Bun |
| CMS | `apps/cms`: Payload 3.94 on Next.js 16 · SQLite or Postgres · EN/DE localisation |
| Content | `packages/content`: typed, bilingual snapshot that seeds the CMS and is the offline fallback |
| Crawl | `data/crawl`: the old site as JSON + Markdown (see its README for data-quality findings) |
| Research | `docs/reports/SynBio public explainer guides.md`: how 16 organisations explain synbio |
| Design | `docs/design/DESIGN.md` (direction) · `docs/design/CRITIQUE.md` (review) |

## Quick start

Requirements: [Bun](https://bun.sh) ≥ 1.3 and Node.js 22.23+ (Next.js/Payload run on Node).

```bash
bun install
```

### Website only (no CMS needed)

```bash
bun run dev:web            # http://localhost:4321  (content from packages/content)
bun run build              # static site in apps/web/dist
```

### Website + CMS

```bash
cp apps/cms/.env.example apps/cms/.env     # set PAYLOAD_SECRET and SEED_ADMIN_PASSWORD
bun run seed                               # creates the admin user and imports all content (~35 s)
bun run dev:cms                            # admin at http://localhost:3001/admin
```

Then build or run the website against the CMS:

```bash
CMS_URL=http://localhost:3001 PUBLIC_CMS_URL=http://localhost:3001 bun run dev:web
```

`CMS_URL` is read at build time; `PUBLIC_CMS_URL` lets the contact and job forms post to the CMS.
If the CMS is unreachable, the build falls back to the committed snapshot (set `CMS_REQUIRED=true`
to fail instead).

## Architecture

```
            ┌──────────────── packages/content (typed snapshot, EN/DE) ───────────────┐
            │                                                                         │
 gasb.de ──►│ scripts/crawl ──► data/crawl ──► scripts/content/build-content.ts ──►   │
            │                                   + authored copy & guide               │
            └──────────────┬───────────────────────────────────────────┬─────────────┘
                           │ seed (Local API)                           │ fallback
                           ▼                                            ▼
                 apps/cms  Payload CMS ── REST (locale=all) ──►  apps/web  Astro (static)
                 editors, drafts, roles     build time               351 pages, EN + DE
                           │                                            ▲
                           └── publish → DEPLOY_HOOK_URL → rebuild ─────┘
```

- **Static first.** The website is fully pre-rendered; interactive parts are small React islands
  that load when they scroll into view. A typical page ships ~95 KB of gzipped JS.
- **One content shape.** CMS and snapshot produce the same `Snapshot` type
  (`packages/content/src/types.ts`), so pages never care where content came from. Localised values
  are `{ en, de }`; rich text is Markdown (snapshot) or Lexical JSON (CMS) and is rendered by
  `apps/web/src/lib/richtext.ts`.
- **Publishing.** Every published change in the CMS triggers the static host's build hook
  (debounced, 30 s), so the site updates a few minutes later.

### Website routes

| Route (EN; DE under `/de/…`) | Content |
|---|---|
| `/` | Home: mission, what we do, Atlas map, guide, news, events, membership |
| `/about/`, `/about/team/`, `/about/advisory-board/` | Mission & vision, team incl. former steering committee (2017–2025), advisory board |
| `/membership/` | Fees, benefits, active membership, documents |
| `/activities/`, `/activities/conferences/`, `/activities/politics/` | Formats, conference archive, politics incl. party-position explorer |
| `/events/`, `/events/[slug]/`, `/events/[slug].ics` | Calendar with filters, detail pages, calendar export |
| `/news/`, `/news/[slug]/` | News with category filter |
| `/atlas/`, `/atlas/labs/`, `/atlas/masters/` | Interactive map, lab directory, programme comparison |
| `/synbio/`, `/synbio/[chapter]/`, `/synbio/glossary/` | The guide: 10 chapters, 11 interactive modules, 46 terms |
| `/jobs/`, `/contact/` | Job board with submission form, contact form |
| `/imprint/`, `/privacy/` | Legal pages |
| `/<slug>/` | Any other CMS page (block-based, can start from a template); `/blocks/` shows every block |

Old WordPress URLs redirect via `dist/_redirects` (Netlify/Cloudflare) and static fallback pages.

### CMS

19 collections and 3 globals (see `apps/cms/src`), grouped for editors:

- **Content**: pages (block-based), media
- **News**: articles (drafts, autosave, versions), categories
- **Events**: events, conference archive
- **Association**: team & advisory board, projects & partners
- **Atlas**: labs, master's programmes
- **SynBio guide**: chapters, glossary, timeline, applications, FAQs, myth-or-fact quiz
- **Community**: job board (public submissions arrive as *pending*), inbox (contact form)
- **Site**: settings, home page, membership · **Administration**: users, redirects

Roles: **admin** (everything incl. users), **editor** (all content), **author** (news and events).
The German editor's guide is in [`docs/cms-guide.de.md`](docs/cms-guide.de.md).

## Content pipeline

```bash
bun run crawl              # re-crawl gasb.de → data/crawl/raw (≈200 MB, git-ignored except API dumps)
bun run crawl:transform    # → data/crawl/json + data/crawl/markdown + INDEX.md
bun run content:build      # → packages/content/data/*.json + optimised media in apps/web/public/media
```

`build-content.ts` converts images to WebP (≤1600 px), copies PDFs, rewrites old links to the new
routes and fixes known typos. Authored content lives in `packages/content/authored/`
(`site.ts` for pages/settings, `guide*.ts` for the guide).

## Deployment

**Website** (any static host). Build command `bun install && bun run build`, output `apps/web/dist`.
Set `CMS_URL` (and `PUBLIC_CMS_URL` for forms) and add the host's build-hook URL to the CMS as
`DEPLOY_HOOK_URL`. `_redirects` works on Netlify and Cloudflare Pages; on Vercel the static
fallback pages handle old URLs.

**CMS** (Node.js host, e.g. a small VM, Railway or Fly.io):

```bash
cd apps/cms && bun install && bun run build && bun run start   # port 3001
```

| Variable | Purpose |
|---|---|
| `PAYLOAD_SECRET` | long random string (required in production) |
| `DATABASE_URI` | `file:./gasb.db` (SQLite) or `postgres://…` |
| `PAYLOAD_PUBLIC_SERVER_URL` | public URL of the CMS, e.g. `https://cms.gasb.de` |
| `WEB_URL` | public website URL (CORS, preview links) |
| `DEPLOY_HOOK_URL` | static host's build hook |

Media files are stored in `apps/cms/media`. For multiple instances, add a storage adapter
(e.g. `@payloadcms/storage-s3`). Email notifications for new contact messages need an email
adapter (e.g. SMTP via `@payloadcms/email-nodemailer`).

## Quality checks

```bash
cd apps/web && bunx astro check      # 0 errors, 0 warnings
```

- **Accessibility:** axe-core (WCAG 2.1 AA + best practice) reports no violations on 21 page types,
  light and dark. All guide modules are keyboard-operable; motion respects `prefers-reduced-motion`.
- **CMS parity:** the snapshot build and the CMS build render the same 351 pages.
- **Seed:** idempotent (upserts by slug; media by filename).

## Before go-live: please review

1. **Privacy policy.** It was migrated unchanged from WordPress and still mentions plugins
   (Jetpack, cookies, reCAPTCHA) that the new site does not use. It needs a legal update for the new
   stack (static hosting, CMS forms).
2. **Imprint.** Two corrections were made and should be confirmed: "Dominic Wiebach" →
   *Dominic Schirmer* (most likely a typo), and the outdated reference "§ 6 MDStV / § 55 RStV" →
   *§ 18 Abs. 2 MStV*.
3. **Guide sources.** The research was done through search extracts. Links and dates in chapter 8
   (regulation) should get a final check against the primary texts, and the chapter should be reviewed
   when the EU Biotech Act or German NGT implementation moves.
4. **Advisory board links.** On the old site several profiles linked to the same page; only the
   first use was kept (see `data/crawl/README.md`).
