/**
 * Build the typed content snapshot (packages/content/data/*.json) from the gasb.de crawl
 * plus authored content (packages/content/authored/*).
 *
 *   bun run content:build
 *
 * - Cleans and migrates posts, events, conferences, people, labs and master programmes
 * - Optimises every referenced image to WebP (≤1600px) into apps/web/public/media
 * - Copies referenced PDFs into apps/web/public/files
 * - Rewrites old gasb.de links to the new information architecture
 * - Fixes known typos from the old site
 */
import { mkdir, writeFile, copyFile, stat } from "node:fs/promises";
import { dirname, join, extname, basename } from "node:path";
import sharp from "sharp";
import type * as T from "../../packages/content/src/types";
import { settings, home, membership, pages, categories, partnersAuthored, conferenceExtras } from "../../packages/content/authored/site";
import { guide } from "../../packages/content/authored/guide";
import { alumni } from "../../packages/content/authored/alumni";

const ROOT = join(import.meta.dir, "../..");
const CRAWL = join(ROOT, "data/crawl");
const RAW_MEDIA = join(CRAWL, "raw/media");
const PUBLIC = join(ROOT, "apps/web/public");
const OUT = join(ROOT, "packages/content/data");

const read = async <X = any>(p: string): Promise<X> => (await Bun.file(join(CRAWL, p)).json()) as X;
const pagesJson = await read<any[]>("json/pages.json");
const postsJson = await read<any[]>("json/posts.json");
const eventsJson = await read<any[]>("json/events.json");
const teamJson = await read<any>("json/team.json");
const labsJson = await read<any>("json/labs.json");
const atlasJson = await read<any>("json/master-programs.json");
const confJson = await read<any>("json/conferences.json");
const mediaJson = await read<any[]>("json/media.json");
const redirectsJson = await read<{ from: string; to: string }[]>("json/redirects.json");

// ------------------------------------------------------------------ text hygiene
const TYPOS: [RegExp, string][] = [
  [/\bgropus\b/g, "groups"],
  [/\bpreperations\b/g, "preparations"],
  [/\breasearch\b/g, "research"],
  [/\bGemany\b/g, "Germany"],
  [/\bweather it is\b/g, "whether it is"],
  [/\bTrough our\b/g, "Through our"],
  [/\bBrowse trough\b/g, "Browse through"],
  [/\bpayed events\b/g, "paid events"],
  [/\badress\b/g, "address"],
  [/\bLubljana\b/g, "Ljubljana"],
  [/\bthe filed for\b/g, "the field for"],
  [/Synthetische Mikrobiologe\b/g, "Synthetische Mikrobiologie"],
  [/\bSaarland university\b/g, "Saarland University"],
  [/\b3th\b/g, "3rd"],
  [/\bofsynthetic\b/g, "of synthetic"],
  [/ {2,}/g, " "],
];
const fix = (s: string) => TYPOS.reduce((acc, [re, to]) => acc.replace(re, to), s ?? "").trim();
const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// ------------------------------------------------------------------ link rewriting
const redirectMap = new Map(redirectsJson.map((r) => [r.from, r.to]));
function rewriteHref(href: string, lang: T.Locale): string {
  try {
    const u = new URL(href.replace("://www.gasb.de", "://gasb.de"));
    if (u.hostname !== "gasb.de") return href;
    if (u.pathname.startsWith("/wp-content/uploads/")) {
      if (/\.pdf$/i.test(u.pathname)) return localFile(href);
      return localImageSync(href) ?? href;
    }
    let p = u.pathname.endsWith("/") ? u.pathname : u.pathname + "/";
    const target = redirectMap.get(p) ?? p;
    if (lang === "de" && !target.startsWith("/de/")) return target === "/" ? "/de/" : `/de${target}`;
    return target + (u.hash ?? "");
  } catch {
    return href;
  }
}

// ------------------------------------------------------------------ media pipeline
const altByUrl = new Map<string, string>(mediaJson.filter((m) => m.alt).map((m) => [m.url, m.alt]));
const imageCache = new Map<string, Promise<T.Img | undefined>>();
const pendingSync = new Map<string, string>();
const fileJobs: Promise<unknown>[] = [];

function rawPathFor(url: string) {
  const rel = decodeURIComponent(new URL(url.replace("://www.gasb.de", "://gasb.de")).pathname.replace(/^\/wp-content\/uploads\//, ""));
  return { rel, abs: join(RAW_MEDIA, rel) };
}
/** ASCII-safe output path (umlauts → ae/oe/ue, spaces → -) */
function safeRel(rel: string) {
  return rel
    .normalize("NFC")
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/Ä/g, "Ae").replace(/Ö/g, "Oe").replace(/Ü/g, "Ue").replace(/ß/g, "ss")
    .normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Za-z0-9._/-]+/g, "-");
}
async function exists(p: string) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

/** Optimise an upload into /media/…webp. Returns undefined if the source is missing. */
function image(url: string | undefined, alt?: string | T.L, maxWidth = 1600): Promise<T.Img | undefined> {
  if (!url) return Promise.resolve(undefined);
  const key = `${url}|${maxWidth}`;
  if (!imageCache.has(key)) {
    imageCache.set(
      key,
      (async () => {
        let { rel, abs } = rawPathFor(url);
        if (!(await exists(abs)) && (await exists(join(RAW_MEDIA, rel.normalize("NFD"))))) abs = join(RAW_MEDIA, rel.normalize("NFD"));
        if (!(await exists(abs))) {
          const orig = rel.replace(/-\d{2,4}x\d{2,4}(?=\.[a-z]{3,4}$)/i, "");
          if (await exists(join(RAW_MEDIA, orig))) {
            rel = orig;
            abs = join(RAW_MEDIA, orig);
          } else {
            console.warn(`  ! missing media ${url}`);
            return undefined;
          }
        }
        const ext = extname(rel).toLowerCase();
        const altText = typeof alt === "string" ? { en: alt } : (alt ?? { en: altByUrl.get(url) ?? "" });
        if (ext === ".svg" || ext === ".gif") {
          const out = join(PUBLIC, "media", safeRel(rel));
          await mkdir(dirname(out), { recursive: true });
          await copyFile(abs, out);
          return { src: `/media/${safeRel(rel)}`, alt: altText };
        }
        const outRel = safeRel(rel.replace(/-\d{2,4}x\d{2,4}(?=\.[a-z]{3,4}$)/i, "").replace(/\.[a-z0-9]+$/i, "")) + (maxWidth < 1600 ? `-w${maxWidth}` : "") + ".webp";
        const out = join(PUBLIC, "media", outRel);
        await mkdir(dirname(out), { recursive: true });
        const img = sharp(abs, { failOn: "none" }).rotate().resize({ width: maxWidth, withoutEnlargement: true });
        const info = await img.webp({ quality: 80, effort: 5 }).toFile(out);
        return { src: `/media/${outRel}`, width: info.width, height: info.height, alt: altText };
      })(),
    );
  }
  return imageCache.get(key)!;
}

/** For inline markdown images we need a synchronous URL: precompute the target path, process async. */
function localImageSync(url: string): string | undefined {
  const { rel } = rawPathFor(url);
  const ext = extname(rel).toLowerCase();
  const outRel = safeRel(ext === ".svg" || ext === ".gif" ? rel : rel.replace(/-\d{2,4}x\d{2,4}(?=\.[a-z]{3,4}$)/i, "").replace(/\.[a-z0-9]+$/i, "") + ".webp");
  if (!pendingSync.has(url)) {
    pendingSync.set(url, outRel);
    // process the original if the size-suffixed file is absent; output path above matches original
    const original = url.replace(/-\d{2,4}x\d{2,4}(?=\.[a-z]{3,4}$)/i, "");
    fileJobs.push(
      (async () => {
        const res = await image(original);
        if (!res) await image(url);
      })(),
    );
  }
  return `/media/${outRel}`;
}

function localFile(url: string): string {
  const { rel, abs } = rawPathFor(url);
  const name = basename(rel);
  fileJobs.push(
    (async () => {
      if (!(await exists(abs))) return console.warn(`  ! missing file ${url}`);
      await mkdir(join(PUBLIC, "files"), { recursive: true });
      await copyFile(abs, join(PUBLIC, "files", name));
    })(),
  );
  return `/files/${name}`;
}

/** Rewrite links + images inside markdown and fix typos. */
function md(text: string | undefined, lang: T.Locale) {
  if (!text) return "";
  let out = fix(text);
  // drop leftover Divi artefacts
  out = out
    .replace(/^\*\*\s*$/gm, "")
    .replace(/^German Association for Synthetic Biology \(GASB\)\s*$/gm, "")
    .replace(/^Deutsche Gesellschaft für Synthetische Biologie \(GASB\)\s*$/gm, "")
    .replace(/^&nbsp;$/gm, "")
    .replace(/\*\*([^*\n]+?)\s*\n\s*\*\*/g, "**$1**")
    .replace(/\[\]\([^)]*\)/g, "");
  out = out.replace(/(!?\[[^\]]*\]\()([^\s)]+)((?:\s+"[^"]*")?\))/g, (_, a, href, b) => a + rewriteHref(href, lang) + b);
  return out.replace(/\n{3,}/g, "\n\n").trim();
}

const firstParagraph = (s: string, max = 220) => {
  const p =
    s
      .split(/\n\n+/)
      .map((x) => x.replace(/[#>*_`]|!\[[^\]]*\]\([^)]*\)|\[([^\]]*)\]\([^)]*\)/g, "$1").trim())
      .find((x) => x.length > 60) ?? "";
  const flat = p.replace(/\s+/g, " ");
  return flat.length > max ? flat.slice(0, flat.lastIndexOf(" ", max)) + "…" : flat;
};

// ------------------------------------------------------------------ helpers for bilingual pairs
function pair<X extends { lang: string; enPath: string }>(arr: X[]) {
  const en = arr.filter((x) => x.lang === "en");
  return en.map((e) => ({ en: e, de: arr.find((x) => x.lang === "de" && x.enPath === e.enPath) }));
}

// ------------------------------------------------------------------ posts
const CATEGORY_MAP: Record<string, string> = {
  Politics: "politics",
  Conference: "events",
  GASB: "association",
  People: "community",
  "GASB meets Ökoprog": "oekoprog",
};
const posts: T.Post[] = [];
for (const { en, de } of pair(postsJson)) {
  const bodyEn = md(en.markdown, "en");
  const bodyDe = de ? md(de.markdown, "de") : undefined;
  const slug = en.slug === "244285-2" ? "jutebeutel-meets-biotech" : en.slug === "244752-2" ? "ebrc-global-forum-synbio-in-germany" : en.slug;
  posts.push({
    slug,
    title: { en: fix(en.title), de: de ? fix(de.title) : undefined },
    // WordPress' generated excerpts drop spaces between tags, so derive excerpts from the body
    excerpt: { en: firstParagraph(bodyEn) || fix(en.excerpt ?? ""), de: bodyDe ? firstParagraph(bodyDe) : undefined },
    body: { en: bodyEn, de: bodyDe },
    date: en.date,
    updated: en.modified,
    categories: [...new Set<string>(en.categories.map((c: string) => CATEGORY_MAP[c]).filter(Boolean))],
    tags: en.tags,
    author: en.author && en.author !== "GASB" ? en.author : undefined,
    image: await image(en.featuredImage, { en: fix(en.title), de: de ? fix(de.title) : undefined }),
    legacyUrl: `https://gasb.de${en.path}`,
  });
}
// fix redirect targets for renamed slugs
for (const r of redirectsJson) {
  if (r.to.includes("244285-2")) r.to = r.to.replace("244285-2", "jutebeutel-meets-biotech");
  if (r.to.includes("244752-2")) r.to = r.to.replace("244752-2", "ebrc-global-forum-synbio-in-germany");
}

// ------------------------------------------------------------------ events
const GASB_EVENTS = /^(gasb-conference|gasb7_conference|synbioreactor|synbio-world-cafe)$/;
const PARTNER_EVENTS = /^(gcsb2024|german-conference-on-synthetic-biology-2026|bio-innovations-europe|key-technologies-in-the-bioeconomy-ktb2022)$/;
const MONTHS: Record<string, number> = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
function parseDateLabel(label?: string): { start?: string; end?: string } {
  if (!label) return {};
  // "11 - 13 Mar 2026", "29 Jun - 01 Jul 2023", "21 Jun 2023"
  const m = label.match(/(\d{1,2})\s*(?:([A-Za-z]{3})[a-z]*)?\s*-\s*(\d{1,2})\s*([A-Za-z]{3})[a-z]*\s*(\d{4})/);
  if (m) {
    const y = Number(m[5]);
    const m2 = MONTHS[m[4]!.toLowerCase()]!;
    const m1 = m[2] ? MONTHS[m[2].toLowerCase()]! : m2;
    const pad = (n: number) => String(n).padStart(2, "0");
    return { start: `${y}-${pad(m1)}-${pad(Number(m[1]))}`, end: `${y}-${pad(m2)}-${pad(Number(m[3]))}` };
  }
  const s = label.match(/(\d{1,2})\s*([A-Za-z]{3})[a-z]*\s*(\d{4})/);
  if (s) {
    const d = `${s[3]}-${String(MONTHS[s[2]!.toLowerCase()]).padStart(2, "0")}-${s[1]!.padStart(2, "0")}`;
    return { start: d, end: d };
  }
  return {};
}
const COUNTRY_HINTS: [RegExp, string][] = [
  [/germany|deutschland|münchen|munich|darmstadt|freiburg|würzburg|straubing|heidelberg|garching/i, "Germany"],
  [/united kingdom|\buk\b|london|newcastle|saffron/i, "United Kingdom"],
  [/france|montpellier/i, "France"],
  [/switzerland|lausanne/i, "Switzerland"],
  [/canada|toronto/i, "Canada"],
  [/california|minnesota|oakland|united states|los angeles|minneapolis|san josé/i, "United States"],
];
const events: T.Event[] = [];
for (const { en, de } of pair(eventsJson)) {
  const dates = en.startDate ? { start: en.startDate, end: en.endDate } : parseDateLabel(en.dateLabel);
  const where = [en.location, en.address].filter(Boolean).join(", ");
  const country = COUNTRY_HINTS.find(([re]) => re.test(where))?.[1];
  const cityGuess = (en.address ?? "").split(",").map((s: string) => s.trim()).find((s: string) => /^(Munich|Freiburg|Würzburg|Darmstadt|Straubing|Heidelberg|Montpellier|Newcastle|Toronto|Lausanne|Oakland|Los Angeles|London|San José|Minneapolis)/.test(s));
  const bodyEn = md(en.markdown, "en");
  const bodyDe = de ? md(de.markdown, "de") : undefined;
  const website = en.website && !/gasb\.de\/(de\/)?events\//.test(en.website) ? en.website.replace("https://gasb.de/conference", "/activities/conferences/") : undefined;
  events.push({
    slug: en.slug.replace(/_/g, "-"),
    title: { en: fix(en.title), de: de ? fix(de.title) : undefined },
    summary: { en: firstParagraph(bodyEn, 200), de: bodyDe ? firstParagraph(bodyDe, 200) : undefined },
    body: { en: bodyEn, de: bodyDe },
    start: dates.start,
    end: dates.end,
    timeLabel: en.timeLabel && en.timeLabel !== "all-day" ? en.timeLabel : undefined,
    venue: en.location && en.location !== "Virtual Meeting" ? fix(en.location) : undefined,
    city: cityGuess?.replace(/\s+(University|campus)$/i, "") ?? (en.slug.includes("gcsb2024") ? "Freiburg" : en.slug.includes("2026") && en.slug.includes("german-conference") ? "Münster" : en.slug === "synbioreactor" ? "Berlin" : undefined),
    country: country ?? (/Virtual/.test(en.location ?? "") ? undefined : undefined),
    format: /virtual/i.test(en.location ?? "") ? "online" : "in-person",
    kind: GASB_EVENTS.test(en.slug) ? "gasb" : PARTNER_EVENTS.test(en.slug) ? "partner" : "community",
    website,
    image: await image(en.featuredImage, { en: fix(en.title) }),
    tags: en.categories ?? [],
    legacyUrl: `https://gasb.de${en.path}`,
  });
}
for (const e of events) if (!e.start) console.warn(`  ! event without date: ${e.slug}`);
// redirect /events/x_y/ → /events/x-y/
for (const r of redirectsJson) if (/^\/(de\/)?events\/.+_/.test(r.to)) r.to = r.to.replace(/_/g, "-");
for (const e of eventsJson.filter((x) => x.slug.includes("_"))) {
  redirectsJson.push({ from: e.path, to: e.path.replace(/_/g, "-") });
}

// ------------------------------------------------------------------ conferences (archive)
const conferences: T.Conference[] = [];
for (const [i, c] of (confJson.en as any[]).entries()) {
  if (!c.year) continue;
  const deC = (confJson.de as any[])[i];
  const edition = Number(c.title.match(/The (\d)/)?.[1] ?? (c.title.match(/GASB (I+)\b/)?.[1]?.length ?? 0)) || 0;
  const extra = conferenceExtras[c.year as number] ?? {};
  conferences.push({
    slug: `gasb-${c.year}`,
    edition,
    title: { en: fix(c.title.replace(/\s+–\s+The \d\w* GASB.*$/, "").replace(/\s+–\s+The \d\w* GASB conference/i, "")), de: deC ? fix(deC.title.replace(/\s+–\s+.*$/, "")) : undefined },
    year: c.year,
    dateLabel: { en: (c.date ?? "").replace(/^Thursday, |^Friday, /, ""), de: deC?.date },
    summary: { en: md(c.summary ?? "", "en"), de: deC?.summary ? md(deC.summary, "de") : undefined },
    topics: (c.topics ?? []).map(fix),
    keynotes: (c.keynotes ?? []).map((k: string) => {
      const m = k.match(/^(.*?)\s*\((.*)\)\s*$/);
      return m ? { name: fix(m[1]!), affiliation: fix(m[2]!) } : { name: fix(k) };
    }),
    image: await image(c.image, { en: fix(c.title) }),
    ...extra,
  } as T.Conference);
}
// GASB 7 (2023, Freiburg, with Designer Biology) lives on its own page on the old site
{
  const p = pagesJson.find((x) => x.path === "/conference/");
  const keynotes: T.Conference["keynotes"] = [];
  const blocks = p.sections.flatMap((s: any) => s.blocks);
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.type === "image" && /rund\.png$/.test(b.src) && blocks[i + 1]?.type === "richText") {
      const lines = blocks[i + 1].markdown.split("\n").map((l: string) => l.trim()).filter(Boolean);
      const name = lines.find((l: string) => l.startsWith("###"))?.replace(/^#+\s*/, "");
      if (!name) continue;
      const titleCase = name.toLowerCase().replace(/(^|\s|-)\S/g, (c: string) => c.toUpperCase());
      const aff = lines.filter((l: string) => !l.startsWith("#") && !l.startsWith("[")).join(" ").replace(/\s+/g, " ").trim();
      const url = blocks[i + 2]?.type === "button" ? blocks[i + 2].href : undefined;
      // the old page repeated each speaker for desktop and mobile layouts
      if (!keynotes.some((k) => k.name === titleCase)) keynotes.push({ name: titleCase, affiliation: fix(aff), url, photo: await image(b.src, titleCase, 480) });
    }
  }
  conferences.unshift({
    slug: "gasb-2023",
    edition: 7,
    title: { en: "GASB 7 × Designer Biology", de: "GASB 7 × Designer Biology" },
    year: 2023,
    dateLabel: { en: "18–20 September 2023", de: "18.–20. September 2023" },
    start: "2023-09-18",
    end: "2023-09-20",
    city: "Freiburg",
    venue: "Kollegiengebäude I, University of Freiburg",
    summary: {
      en: "The 7th annual GASB conference, held together with the EFB's Designer Biology series, brought synthetic biology and biomaterials researchers to Freiburg.",
      de: "Die 7. GASB-Jahrestagung fand gemeinsam mit der Designer-Biology-Reihe der EFB in Freiburg statt und brachte Forschende aus Synthetischer Biologie und Biomaterialien zusammen.",
    },
    topics: [],
    keynotes,
    // the old header image is white-on-transparent and unreadable on a light page; use the organisers' banner
    image: await image("https://gasb.de/wp-content/uploads/2023/02/GASB7-Organizers.png", "GASB 7 × Designer Biology organisers"),
  });
}
conferences.sort((a, b) => b.year - a.year);

// ------------------------------------------------------------------ people
const people: T.Person[] = [];
const GROUP: Record<string, T.PersonGroup> = { "Steering Committee": "steering", "Project Leaders": "project-lead", "Active in GASB": "active" };
for (const [i, p] of (teamJson.en.steering as any[]).entries()) {
  const de = (teamJson.de.steering as any[]).find((x) => x.name === p.name);
  const email = p.links.find((l: any) => l.kind === "email")?.href.replace(/^mailto:/, "").trim();
  people.push({
    slug: slugify(p.name),
    name: p.name,
    role: p.position ? { en: fix(p.position), de: de?.position ? fix(de.position) : undefined } : undefined,
    group: GROUP[p.group] ?? "active",
    bio: p.bio ? { en: md(p.bio, "en"), de: de?.bio ? md(de.bio, "de") : undefined } : undefined,
    photo: await image(p.image, p.name, 800),
    email,
    linkedin: p.links.find((l: any) => l.kind === "linkedin")?.href,
    x: p.links.find((l: any) => l.kind === "x")?.href,
    order: i,
  });
}
for (const [i, p] of (teamJson.en.advisory as any[]).entries()) {
  const de = (teamJson.de.advisory as any[]).find((x) => x.name === p.name);
  people.push({
    slug: slugify(p.name),
    name: p.name,
    role: p.role ? { en: p.role, de: de?.role ?? (p.role === "Chair" ? "Vorsitz" : p.role === "Vice Chair" ? "Stellv. Vorsitz" : undefined) } : undefined,
    group: p.role ? "advisory-chair" : "advisory",
    affiliation: fix(p.affiliation ?? ""),
    photo: await image(p.image, p.name, 800),
    website: p.href,
    order: i,
  });
}
people.push({
  slug: "hr-team",
  name: "HR Team",
  role: { en: "Member administration", de: "Mitgliederverwaltung" },
  group: "office",
  email: "hr@ga-sb.de",
  bio: {
    en: "Questions about joining, getting active or membership fees? Write to the HR team.",
    de: "Fragen zum Beitritt, zur aktiven Mitarbeit oder zu Mitgliedsbeiträgen? Schreib dem HR-Team.",
  },
  order: 0,
});

// former steering committee members: offices are attached to an existing person (e.g. now on the
// advisory board) or the person is added to the "alumni" group. Ordered by most recent office.
{
  const last = (a: (typeof alumni)[number]) => Math.max(...a.offices.map(([, from, to]) => to ?? from));
  const first = (a: (typeof alumni)[number]) => Math.min(...a.offices.map(([, from]) => from));
  const sorted = [...alumni].sort((a, b) => last(b) - last(a) || first(a) - first(b) || a.name.localeCompare(b.name));
  for (const [i, a] of sorted.entries()) {
    const offices: T.Office[] = a.offices
      .map(([title, from, to]) => ({ title, from, to: to ?? from }))
      .sort((x, y) => y.to - x.to || y.from - x.from);
    const slug = slugify(a.name);
    const existing = people.find((p) => p.slug === slug);
    if (existing?.group === "steering") throw new Error(`${a.name} is on the current steering committee; remove from alumni.ts`);
    if (existing) {
      existing.offices = offices;
      continue;
    }
    people.push({ slug, name: a.name, group: "alumni", photo: await image(a.photo, a.name, 400), offices, order: i });
  }
}

// ------------------------------------------------------------------ labs
const CITY: Record<string, [number, number]> = {
  Marburg: [50.8021, 8.7667], Darmstadt: [49.8728, 8.6512], Potsdam: [52.3906, 13.0645], Aachen: [50.7753, 6.0839],
  Magdeburg: [52.1205, 11.6276], Jülich: [50.922, 6.3583], Jena: [50.9271, 11.5892], Munich: [48.1351, 11.582],
  Straubing: [48.8777, 12.5731], Berlin: [52.52, 13.405], Bielefeld: [52.0302, 8.5325], Frankfurt: [50.1109, 8.6821],
  Würzburg: [49.7913, 9.9534], Freiburg: [47.999, 7.8421], Braunschweig: [52.2689, 10.5268], Ulm: [48.4011, 9.9876],
  Ansbach: [49.3007, 10.5719], Konstanz: [47.6779, 9.1732], Garching: [48.2489, 11.651], Tübingen: [48.5216, 9.0576],
  Halle: [51.4969, 11.9688], Biberach: [48.0984, 9.788], Stuttgart: [48.7758, 9.1829], Düsseldorf: [51.2277, 6.7735],
  Saarbrücken: [49.2402, 6.9969], Leipzig: [51.3397, 12.3731], Greifswald: [54.0865, 13.3923], Regensburg: [49.0134, 12.1016],
  Bonn: [50.7374, 7.0982], Cologne: [50.9375, 6.9603], Heidelberg: [49.3988, 8.6724], Münster: [51.9607, 7.6261],
};
const labs: T.Lab[] = [];
for (const [i, l] of (labsJson.en as any[]).entries()) {
  const de = (labsJson.de as any[])[i];
  const city = l.city ?? "Berlin";
  const [lat, lng] = CITY[city] ?? [51.1657, 10.4515];
  labs.push({
    slug: slugify(l.pi.replace(/^(Prof\.|Dr\.|PD|Jun\.-Prof\.)\s*/g, "")),
    pi: fix(l.pi),
    institute: fix(l.institute ?? ""),
    address: fix(l.address ?? ""),
    city,
    postalCode: l.postalCode,
    lat,
    lng,
    description: { en: md(l.description ?? "", "en"), de: de?.description ? md(de.description, "de") : undefined },
    photo: await image(l.image, l.pi, 480),
    website: l.links?.find((x: any) => x.kind === "website")?.href,
    email: l.links?.find((x: any) => x.kind === "email")?.href?.replace(/^mailto:/, ""),
  });
}
// unique slugs
const seen = new Map<string, number>();
for (const l of labs) {
  const n = seen.get(l.slug) ?? 0;
  seen.set(l.slug, n + 1);
  if (n) l.slug = `${l.slug}-${n + 1}`;
}

// ------------------------------------------------------------------ master programmes
const LABEL_DE: Record<string, string> = {
  "Course of Study": "Studiengang",
  "Duration of Study": "Regelstudienzeit",
  "Mandatory Courses": "Pflichtmodule",
  "Elective Courses": "Wahlpflichtmodule",
  "Practical Work": "Praktische Arbeit",
  Language: "Sprache",
  "Special Features": "Besonderheiten",
  "Important Links": "Wichtige Links",
  "Possibility to focus on SynBio": "Schwerpunkt SynBio möglich",
  "Possibility to focus on synbio": "Schwerpunkt SynBio möglich",
  "SynBio Center": "SynBio-Zentrum",
  "SynBio related research groups (biology)": "SynBio-Forschungsgruppen (Biologie)",
  "Possible degree of focus": "Möglicher Schwerpunktanteil",
  iGEM: "iGEM",
  "Master thesis in the field of SynBio in industry/ another university": "Masterarbeit zu SynBio in Industrie / an anderer Uni",
  "Aspects of Synthetic Biology which are taught": "Gelehrte Aspekte der Synthetischen Biologie",
  "Study Office": "Studienbüro",
  Address: "Adresse",
};
const PROGRAM_CITY: [RegExp, string][] = [
  [/Marburg/, "Marburg"],
  [/Darmstadt/, "Darmstadt"],
  [/Aachen/, "Aachen"],
  [/Cologne|Köln/, "Cologne"],
  [/Saarland/, "Saarbrücken"],
];
const markers = atlasJson.en.markers as { id: string; lat: number; lng: number }[];
const programs: T.MasterProgram[] = (atlasJson.en.programs as any[]).map((p) => {
  const city = PROGRAM_CITY.find(([re]) => re.test(p.heading))?.[1] ?? p.heading;
  const marker = markers.find((m) => m.id === city || (city === "Cologne" && m.id === "Cologne"));
  const all = p.slides.flatMap((s: any) => s.rows) as { key: string; value: string; links: any[] }[];
  const get = (re: RegExp) => all.find((r) => re.test(r.key));
  const fact = (r: { key: string; value: string; links: any[] }): T.ProgramFact => ({
    label: { en: fix(r.key.replace(/synbio/i, "SynBio")), de: LABEL_DE[r.key] },
    value: { en: fix(r.value.replace(/^-/gm, "").replace(/\n-/g, "\n")) },
    links: r.links?.length ? r.links : undefined,
  });
  const degree = p.slides[0].title && p.slides[0].title !== "General Information" ? p.slides[0].title : (get(/Course of Study/)?.value ?? "");
  const topicsRow = get(/following topics/);
  const topics = (topicsRow?.value ?? "")
    .split(/[#\n]+/)
    .map((t) => t.replace(/^[-–]\s*/, "").replace(/([a-z])([A-Z])/g, "$1 $2").trim())
    .filter((t) => t && t !== "–");
  const university = fix(p.heading === "TU Darmstadt" ? "Technical University of Darmstadt" : p.heading === "Rheinisch-Westfälische Technische Hochschule Aachen" ? "RWTH Aachen University" : p.heading);
  const [s0, s1, s2] = p.slides;
  return {
    slug: slugify(`${university}-${degree}`),
    university,
    city,
    lat: marker?.lat ?? CITY[city]?.[0] ?? 51,
    lng: marker?.lng ?? CITY[city]?.[1] ?? 10,
    degree: fix(degree.replace(/^M\. ?Sc\. /, "M.Sc. ").replace(/\s*\(M\. Sc\.\)/, " (M.Sc.)")),
    duration: get(/Duration/)?.value,
    language: get(/^Language/) ? { en: get(/^Language/)!.value } : undefined,
    synbioFocus: get(/Possibility to focus/) ? { en: get(/Possibility to focus/)!.value } : undefined,
    topics,
    website: get(/Important Links/)?.links?.[0]?.href,
    facts: s0.rows.filter((r: any) => !/following topics|Course of Study/.test(r.key)).map(fact),
    synbioFacts: (s1?.rows ?? []).map(fact),
    contact: (s2?.rows ?? []).map(fact),
  };
});

// ------------------------------------------------------------------ partners (logos)
const partners: T.Partner[] = [];
for (const p of partnersAuthored) {
  partners.push({ ...p, logo: p.logoUrl ? await image(p.logoUrl, p.name, 800) : undefined } as T.Partner);
}

// ------------------------------------------------------------------ pages: resolve images in authored blocks
async function resolveBlocks(list: T.Page[]) {
  for (const page of list)
    for (const b of page.blocks as any[]) {
      if (b.type === "formats") for (const it of b.items) if (it.logoUrl) it.logo = await image(it.logoUrl, it.title, 800);
      if (b.type === "richText") b.body = { en: md(b.body.en, "en"), de: b.body.de ? md(b.body.de, "de") : undefined };
      if (b.type === "hero" && b.imageUrl) b.image = await image(b.imageUrl, b.imageAlt, 1600);
      if (b.type === "split") for (const r of b.rows) if (r.imageUrl) r.image = await image(r.imageUrl, r.imageAlt, 1200);
      if (b.type === "cards") for (const it of b.items) if (it.imageUrl) it.image = await image(it.imageUrl, it.title, 1200);
      if (b.type === "logos") for (const it of b.items) if (it.logoUrl) it.logo = await image(it.logoUrl, it.name, 800);
      for (const o of [b, ...(b.rows ?? []), ...(b.items ?? [])]) for (const k of ["imageUrl", "imageAlt", "logoUrl"]) delete o[k];
    }
  return list;
}
const resolvedPages = await resolveBlocks(pages(pagesJson, md));

// ------------------------------------------------------------------ documents referenced from settings
for (const f of ["https://gasb.de/wp-content/uploads/2026/10/GASB-Satzung-2026.pdf", "https://gasb.de/wp-content/uploads/2025/04/GASB_Lastschriftmandat.pdf"]) localFile(f);

// ------------------------------------------------------------------ write
await Promise.all(fileJobs);
await Promise.all([...imageCache.values()]);
const snapshot: T.Snapshot = {
  settings,
  home,
  membership,
  categories,
  posts,
  events,
  conferences,
  people,
  labs,
  programs,
  partners,
  jobs: [],
  pages: resolvedPages,
  redirects: redirectsJson.filter((r) => r.from !== r.to),
  guide,
};
await mkdir(OUT, { recursive: true });
for (const [key, value] of Object.entries(snapshot)) {
  await writeFile(join(OUT, `${key}.json`), JSON.stringify(value, null, 2) + "\n");
}
console.log(
  `[content] posts ${posts.length} · events ${events.length} · conferences ${conferences.length} · people ${people.length} · labs ${labs.length} · programmes ${programs.length} · partners ${partners.length} · pages ${resolvedPages.length} · images ${imageCache.size} · guide chapters ${guide.chapters.length}`,
);
