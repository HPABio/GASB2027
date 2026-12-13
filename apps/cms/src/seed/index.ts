/**
 * Seed the CMS from the committed content snapshot (packages/content/data).
 *
 *   bun run seed            (from apps/cms, or `bun run seed` at the repo root)
 *
 * Idempotent: documents are matched by slug and updated; media are matched by filename.
 * English is written first, then German into the same documents (array/block row ids are
 * reused so localised sub-fields line up).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getPayload, type Payload, type CollectionSlug } from "payload";
import config from "@payload-config";
import { convertMarkdownToLexical, editorConfigFactory } from "@payloadcms/richtext-lexical";
import type * as T from "../../../../packages/content/src/types";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(dirname, "../../../..");
const DATA = path.join(ROOT, "packages/content/data");
const PUBLIC = path.join(ROOT, "apps/web/public");
const read = <X>(name: string): X => JSON.parse(fs.readFileSync(path.join(DATA, `${name}.json`), "utf8"));

const ctx = { disableDeploy: true };
const log = (...a: unknown[]) => console.log("[seed]", ...a);

let payload: Payload;
let editorConfig: Awaited<ReturnType<typeof editorConfigFactory.default>>;

// ------------------------------------------------------------------ helpers
const de = <X>(v: T.L<X> | undefined): X | undefined => (v ? (v.de ?? v.en) : undefined);
const en = <X>(v: T.L<X> | undefined): X | undefined => v?.en;

const mediaIds = new Map<string, Promise<number | string | undefined>>();
let lock: Promise<unknown> = Promise.resolve();
/** Upload (or find) an image. Uploads run one at a time: filenames are unique in the media collection. */
function media(img?: T.Img | null): Promise<number | string | undefined> {
  if (!img?.src) return Promise.resolve(undefined);
  if (!mediaIds.has(img.src)) {
    const job = lock.then(async () => {
      const file = path.join(PUBLIC, img.src);
      if (!fs.existsSync(file)) {
        log(`  ! missing file ${img.src}`);
        return undefined;
      }
      // keep the year/month folder in the stored filename so identical basenames never clash
      const filename = img.src.replace(/^\/media\//, "").replaceAll("/", "-");
      const existing = await payload.find({ collection: "media", where: { filename: { equals: filename } }, limit: 1, depth: 0 });
      if (existing.docs[0]) return existing.docs[0].id;
      const doc = await payload.create({
        collection: "media",
        data: { alt: img.alt?.en ?? "" },
        file: { data: fs.readFileSync(file), mimetype: mimeOf(file), name: filename, size: fs.statSync(file).size },
        locale: "en",
        context: ctx,
      });
      if (img.alt?.de && img.alt.de !== img.alt.en) await payload.update({ collection: "media", id: doc.id, data: { alt: img.alt.de }, locale: "de", context: ctx });
      return doc.id;
    });
    lock = job.catch(() => undefined);
    mediaIds.set(img.src, job);
  }
  return mediaIds.get(img.src)!;
}
const mimeOf = (f: string) => ({ ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".svg": "image/svg+xml", ".pdf": "application/pdf" })[path.extname(f).toLowerCase()] ?? "application/octet-stream";

/** Markdown → Lexical, with ![alt](/media/…) lines turned into upload nodes. */
async function rich(md?: string): Promise<any> {
  if (!md) return undefined;
  // Lexical's markdown import does not unescape turndown's backslash escapes ("1\\." → "1.")
  md = md.replace(/\\([\\`*_{}\[\]()#+\-.!>|~])/g, "$1");
  const chunks = md.split(/\n(?=!\[)|(?<=\))\n/);
  const children: any[] = [];
  let buffer = "";
  const flush = () => {
    if (!buffer.trim()) return;
    const doc = convertMarkdownToLexical({ editorConfig, markdown: buffer });
    children.push(...(doc.root.children as any[]));
    buffer = "";
  };
  for (const chunk of chunks) {
    const m = chunk.trim().match(/^!\[([^\]]*)\]\((\/media\/[^\s)]+)(?:\s+"[^"]*")?\)$/);
    if (m) {
      flush();
      const id = await media({ src: m[2]!, alt: { en: m[1] ?? "" } });
      if (id) children.push({ type: "upload", relationTo: "media", value: id, fields: null, format: "", version: 3 });
    } else buffer += (buffer ? "\n" : "") + chunk;
  }
  flush();
  return { root: { type: "root", format: "", indent: 0, version: 1, direction: "ltr", children } };
}

async function upsert(collection: CollectionSlug, where: Record<string, unknown>, dataEn: Record<string, any>, dataDe?: (doc: any) => Promise<Record<string, any>> | Record<string, any>, extra: { draft?: boolean } = {}) {
  const found = await payload.find({ collection, where: where as any, limit: 1, depth: 0, draft: true });
  const opts = { collection, locale: "en" as const, context: ctx, depth: 0 };
  const doc = found.docs[0]
    ? await payload.update({ ...opts, id: found.docs[0].id, data: dataEn, draft: extra.draft })
    : await payload.create({ ...opts, data: dataEn, draft: extra.draft });
  if (dataDe) {
    const fresh = await payload.findByID({ collection, id: doc.id, locale: "en", depth: 0, draft: true });
    const d = await dataDe(fresh);
    if (Object.keys(d).length) await payload.update({ collection, id: doc.id, data: d, locale: "de", context: ctx, depth: 0 });
  }
  return doc;
}

const published = { _status: "published" };

// ------------------------------------------------------------------ main
async function main() {
  payload = await getPayload({ config });
  editorConfig = await editorConfigFactory.default({ config: payload.config });

  // admin user
  const email = process.env.SEED_ADMIN_EMAIL ?? "admin@ga-sb.de";
  const users = await payload.find({ collection: "users", where: { email: { equals: email } }, limit: 1 });
  if (!users.docs.length) {
    const password = process.env.SEED_ADMIN_PASSWORD;
    if (!password) throw new Error("Set SEED_ADMIN_PASSWORD to create the first admin user");
    await payload.create({ collection: "users", data: { email, password, name: "GASB Admin", role: "admin" } });
    log(`created admin ${email}`);
  }

  // categories
  const categories = read<T.Category[]>("categories");
  const catIds = new Map<string, number | string>();
  for (const c of categories) {
    const doc = await upsert("categories", { slug: { equals: c.slug } }, { slug: c.slug, name: en(c.name) }, () => ({ name: de(c.name) }));
    catIds.set(c.slug, doc.id);
  }
  log(`categories ${categories.length}`);

  // posts
  const posts = read<T.Post[]>("posts");
  for (const p of posts) {
    await upsert(
      "posts",
      { slug: { equals: p.slug } },
      {
        ...published,
        slug: p.slug,
        title: en(p.title),
        excerpt: en(p.excerpt),
        body: await rich(en(p.body)),
        date: p.date,
        author: p.author,
        image: await media(p.image),
        categories: p.categories.map((c) => catIds.get(c)).filter(Boolean),
        tags: p.tags,
        legacyUrl: p.legacyUrl,
      },
      async () => ({ ...published, title: de(p.title), excerpt: de(p.excerpt), body: p.body.de ? await rich(p.body.de) : undefined }),
    );
  }
  log(`posts ${posts.length}`);

  // events
  const events = read<T.Event[]>("events");
  for (const e of events) {
    await upsert(
      "events",
      { slug: { equals: e.slug } },
      {
        ...published,
        slug: e.slug,
        title: en(e.title),
        summary: en(e.summary),
        body: await rich(en(e.body)),
        start: e.start,
        end: e.end,
        timeLabel: e.timeLabel,
        venue: e.venue,
        city: e.city,
        country: e.country,
        format: e.format,
        kind: e.kind,
        website: e.website,
        image: await media(e.image),
        tags: e.tags,
        legacyUrl: e.legacyUrl,
      },
      async () => ({ ...published, title: de(e.title), summary: de(e.summary), body: e.body.de ? await rich(e.body.de) : undefined }),
    );
  }
  log(`events ${events.length}`);

  // conferences
  const conferences = read<T.Conference[]>("conferences");
  for (const c of conferences) {
    await upsert(
      "conferences",
      { slug: { equals: c.slug } },
      {
        slug: c.slug,
        title: en(c.title),
        year: c.year,
        edition: c.edition,
        dateLabel: en(c.dateLabel),
        start: c.start,
        end: c.end,
        city: c.city,
        venue: c.venue,
        summary: await rich(en(c.summary)),
        topics: c.topics,
        keynotes: await Promise.all(c.keynotes.map(async (k) => ({ name: k.name, affiliation: k.affiliation, url: k.url, photo: await media(k.photo) }))),
        image: await media(c.image),
        website: c.website,
      },
      async () => ({ title: de(c.title), dateLabel: de(c.dateLabel), summary: c.summary.de ? await rich(c.summary.de) : undefined }),
    );
  }
  log(`conferences ${conferences.length}`);

  // people
  const people = read<T.Person[]>("people");
  for (const p of people) {
    await upsert(
      "people",
      { slug: { equals: p.slug } },
      {
        slug: p.slug,
        name: p.name,
        group: p.group,
        order: p.order,
        role: en(p.role),
        affiliation: p.affiliation,
        photo: await media(p.photo),
        bio: await rich(en(p.bio)),
        email: p.email,
        linkedin: p.linkedin,
        x: p.x,
        website: p.website,
        offices: p.offices?.map((o) => ({ title: o.title.en, from: o.from, to: o.to })),
      },
      async (doc: any) => ({
        role: de(p.role),
        bio: p.bio?.de ? await rich(p.bio.de) : undefined,
        // localized fields inside arrays are matched by row id
        offices: p.offices?.length ? p.offices.map((o, i) => ({ id: doc?.offices?.[i]?.id, title: o.title.de ?? o.title.en, from: o.from, to: o.to })) : undefined,
      }),
    );
  }
  log(`people ${people.length}`);

  // labs
  const labs = read<T.Lab[]>("labs");
  for (const l of labs) {
    await upsert(
      "labs",
      { slug: { equals: l.slug } },
      { slug: l.slug, pi: l.pi, institute: l.institute || "–", address: l.address, city: l.city, postalCode: l.postalCode, lat: l.lat, lng: l.lng, description: await rich(en(l.description)), photo: await media(l.photo), website: l.website, email: l.email },
      async () => (l.description.de ? { description: await rich(l.description.de) } : {}),
    );
  }
  log(`labs ${labs.length}`);

  // programmes
  const programs = read<T.MasterProgram[]>("programs");
  const valid = (fs: T.ProgramFact[]) => fs.filter((f) => f.label?.en?.trim());
  const factsEn = (fs: T.ProgramFact[]) => valid(fs).map((f) => ({ label: en(f.label), value: en(f.value), links: f.links }));
  const factsDe = (fs: T.ProgramFact[], rows: any[] = []) => valid(fs).map((f, i) => ({ id: rows[i]?.id, label: de(f.label), value: de(f.value), links: rows[i]?.links }));
  for (const p of programs) {
    await upsert(
      "programs",
      { slug: { equals: p.slug } },
      { slug: p.slug, degree: p.degree, university: p.university, city: p.city, lat: p.lat, lng: p.lng, duration: p.duration, language: en(p.language), synbioFocus: en(p.synbioFocus), topics: p.topics, website: p.website, facts: factsEn(p.facts), synbioFacts: factsEn(p.synbioFacts), contact: factsEn(p.contact) },
      (doc) => ({ language: de(p.language), synbioFocus: de(p.synbioFocus), facts: factsDe(p.facts, doc.facts), synbioFacts: factsDe(p.synbioFacts, doc.synbioFacts), contact: factsDe(p.contact, doc.contact) }),
    );
  }
  log(`programmes ${programs.length}`);

  // partners
  const partners = read<T.Partner[]>("partners");
  for (const p of partners) {
    await upsert("partners", { slug: { equals: p.slug } }, { slug: p.slug, name: p.name, kind: p.kind, url: p.url, logo: await media(p.logo), description: en(p.description) }, () => ({ description: de(p.description) }));
  }
  log(`partners ${partners.length}`);

  // pages (blocks)
  const pages = read<T.Page[]>("pages");
  for (const page of pages) {
    const blocksEn = await Promise.all(page.blocks.map((b) => blockData(b, "en")));
    await upsert(
      "pages",
      { slug: { equals: page.slug } },
      { ...published, slug: page.slug, title: en(page.title), intro: en(page.intro), blocks: blocksEn, legacyUrl: page.legacyUrl, noindex: page.noindex ?? false },
      async (doc) => ({
        ...published,
        title: de(page.title),
        intro: de(page.intro),
        blocks: await Promise.all(page.blocks.map((b, i) => blockData(b, "de", doc.blocks?.[i]))),
      }),
    );
  }
  log(`pages ${pages.length}`);

  // guide
  const guide = read<T.Snapshot["guide"]>("guide");
  for (const ch of guide.chapters) {
    await upsert(
      "guide-chapters",
      { slug: { equals: ch.slug } },
      { ...published, slug: ch.slug, order: ch.order, title: en(ch.title), summary: en(ch.summary), keyIdeas: en(ch.keyIdeas), body: await rich(en(ch.body)), interactive: ch.interactive, readingMinutes: ch.readingMinutes, sources: ch.sources },
      async () => ({ ...published, title: de(ch.title), summary: de(ch.summary), keyIdeas: de(ch.keyIdeas), body: ch.body.de ? await rich(ch.body.de) : undefined }),
    );
  }
  for (const g of guide.glossary) {
    await upsert("glossary", { slug: { equals: g.slug } }, { slug: g.slug, term: en(g.term), definition: en(g.definition), related: g.related, chapter: g.chapter }, () => ({ term: de(g.term), definition: de(g.definition) }));
  }
  for (const m of guide.milestones) {
    await upsert("milestones", { and: [{ year: { equals: m.year } }, { title: { equals: en(m.title) } }] }, { year: m.year, title: en(m.title), body: en(m.body), category: m.category, source: m.source }, () => ({ title: de(m.title), body: de(m.body) }));
  }
  for (const a of guide.applications) {
    await upsert("applications", { slug: { equals: a.slug } }, { slug: a.slug, sector: a.sector, maturity: a.maturity, title: en(a.title), body: en(a.body), example: a.example, where: a.where, source: a.source }, () => ({ title: de(a.title), body: de(a.body) }));
  }
  for (const f of guide.faqs) {
    await upsert("faqs", { slug: { equals: f.slug } }, { slug: f.slug, topic: f.topic, q: en(f.q), a: await rich(en(f.a)) }, async () => ({ q: de(f.q), a: f.a.de ? await rich(f.a.de) : undefined }));
  }
  for (const item of guide.quiz ?? []) {
    await upsert("quiz", { slug: { equals: item.slug } }, { slug: item.slug, verdict: item.verdict, statement: en(item.statement), explanation: en(item.explanation), source: item.source }, () => ({ statement: de(item.statement), explanation: de(item.explanation) }));
  }
  log(`guide: ${guide.chapters.length} chapters, ${guide.glossary.length} terms, ${guide.milestones.length} milestones, ${guide.applications.length} applications, ${guide.faqs.length} faqs`);

  // redirects
  const redirects = read<{ from: string; to: string }[]>("redirects");
  for (const r of redirects) await upsert("redirects", { from: { equals: r.from } }, r);
  log(`redirects ${redirects.length}`);

  // globals
  const s = read<T.Settings>("settings");
  await payload.updateGlobal({
    slug: "settings",
    locale: "en",
    context: ctx,
    data: {
      name: s.name,
      legalName: s.legalName,
      germanName: s.germanName,
      email: s.email,
      tagline: en(s.tagline),
      description: en(s.description),
      address: { ...s.address, country: en(s.address.country) },
      register: s.register,
      board: s.board.map((b) => ({ name: b.name, role: en(b.role) })),
      editorial: s.editorial,
      social: s.social,
      membershipFormUrl: s.membershipFormUrl,
      memberPortalUrl: s.memberPortalUrl,
      statutes: s.statutes ? { label: en(s.statutes.label), href: s.statutes.href } : undefined,
      sepaForm: s.sepaForm ? { label: en(s.sepaForm.label), href: s.sepaForm.href } : undefined,
      announcement: s.announcement ? { enabled: s.announcement.enabled, text: en(s.announcement.text), href: s.announcement.href } : undefined,
    } as any,
  });
  const sEn = (await payload.findGlobal({ slug: "settings", locale: "en", depth: 0 })) as any;
  await payload.updateGlobal({
    slug: "settings",
    locale: "de",
    context: ctx,
    data: {
      tagline: de(s.tagline),
      description: de(s.description),
      address: { ...sEn.address, country: de(s.address.country) },
      board: s.board.map((b, i) => ({ id: sEn.board?.[i]?.id, name: b.name, role: de(b.role) })),
      statutes: s.statutes ? { ...sEn.statutes, label: de(s.statutes.label) } : undefined,
      sepaForm: s.sepaForm ? { ...sEn.sepaForm, label: de(s.sepaForm.label) } : undefined,
    } as any,
  });

  const h = read<T.Home>("home");
  await payload.updateGlobal({ slug: "home", locale: "en", context: ctx, data: { heroTitle: en(h.heroTitle), heroBody: en(h.heroBody), pillars: h.pillars.map((p) => ({ title: en(p.title), body: en(p.body), href: p.href, linkLabel: en(p.linkLabel) })) } as any });
  const hEn = (await payload.findGlobal({ slug: "home", locale: "en", depth: 0 })) as any;
  await payload.updateGlobal({ slug: "home", locale: "de", context: ctx, data: { heroTitle: de(h.heroTitle), heroBody: de(h.heroBody), pillars: h.pillars.map((p, i) => ({ id: hEn.pillars?.[i]?.id, title: de(p.title), body: de(p.body), href: p.href, linkLabel: de(p.linkLabel) })) } as any });

  const m = read<T.Membership>("membership");
  await payload.updateGlobal({
    slug: "membership",
    locale: "en",
    context: ctx,
    data: { intro: en(m.intro), benefits: m.benefits.map((b) => ({ title: en(b.title), body: en(b.body) })), fees: m.fees.map((f) => ({ label: en(f.label), amount: f.amount, note: en(f.note) })), active: en(m.active), contact: { name: en(m.contact.name), email: m.contact.email } } as any,
  });
  const mEn = (await payload.findGlobal({ slug: "membership", locale: "en", depth: 0 })) as any;
  await payload.updateGlobal({
    slug: "membership",
    locale: "de",
    context: ctx,
    data: {
      intro: de(m.intro),
      benefits: m.benefits.map((b, i) => ({ id: mEn.benefits?.[i]?.id, title: de(b.title), body: de(b.body) })),
      fees: m.fees.map((f, i) => ({ id: mEn.fees?.[i]?.id, label: de(f.label), amount: f.amount, note: de(f.note) })),
      active: de(m.active),
      contact: { name: de(m.contact.name), email: m.contact.email },
    } as any,
  });
  log("globals settings, home, membership");
  log(`done (${mediaIds.size} media files)`);
}

/** Map a snapshot block to Payload block data for one locale (reusing row ids for DE). */
async function blockData(b: T.Block, locale: T.Locale, prev?: any): Promise<any> {
  const pick = <X>(v?: T.L<X>) => (locale === "en" ? en(v) : de(v));
  const id = prev?.id;
  const rowId = (arr: any[] | undefined, i: number) => arr?.[i]?.id;
  const lnk = (l?: T.Link) => (l ? { label: pick(l.label), href: l.href } : undefined);
  switch (b.type) {
    case "richText":
      return { id, blockType: "richText", body: await rich(pick(b.body)) };
    case "features":
      return { id, blockType: "features", heading: pick(b.heading), intro: pick(b.intro), items: b.items.map((it, i) => ({ id: rowId(prev?.items, i), title: pick(it.title), body: pick(it.body), icon: it.icon, href: it.href })) };
    case "formats":
      return { id, blockType: "formats", heading: pick(b.heading), items: await Promise.all(b.items.map(async (it, i) => ({ id: rowId(prev?.items, i), title: pick(it.title), body: pick(it.body), logo: await media(it.logo), href: it.href, cta: pick(it.cta) }))) };
    case "cta":
      return { id, blockType: "cta", heading: pick(b.heading), body: pick(b.body), primary: b.primary ? { label: pick(b.primary.label), href: b.primary.href } : undefined, secondary: b.secondary ? { label: pick(b.secondary.label), href: b.secondary.href } : undefined };
    case "faq":
      return { id, blockType: "faq", heading: pick(b.heading), items: await Promise.all(b.items.map(async (it, i) => ({ id: rowId(prev?.items, i), q: pick(it.q), a: await rich(pick(it.a)) }))) };
    case "quote":
      return { id, blockType: "quote", quote: pick(b.quote), author: b.author, role: pick(b.role) };
    case "positions":
      return {
        id,
        blockType: "positions",
        heading: pick(b.heading),
        intro: pick(b.intro),
        source: pick(b.source),
        questions: await Promise.all(
          b.questions.map(async (q, i) => ({
            id: rowId(prev?.questions, i),
            title: pick(q.title),
            question: pick(q.question),
            answers: await Promise.all(q.answers.map(async (a, j) => ({ id: prev?.questions?.[i]?.answers?.[j]?.id, party: a.party, answer: await rich(pick(a.answer)) }))),
          })),
        ),
      };
    case "postList": {
      const cat = await payload.find({ collection: "categories", where: { slug: { equals: b.category } }, limit: 1, depth: 0 });
      return { id, blockType: "postList", heading: pick(b.heading), category: cat.docs[0]?.id, limit: b.limit };
    }
    case "hero":
      return { id, blockType: "hero", heading: pick(b.heading), body: pick(b.body), image: await media(b.image), primary: lnk(b.primary), secondary: lnk(b.secondary) };
    case "split":
      return { id, blockType: "split", heading: pick(b.heading), rows: await Promise.all(b.rows.map(async (r, i) => ({ id: rowId(prev?.rows, i), title: pick(r.title), body: pick(r.body), image: await media(r.image), link: lnk(r.link) }))) };
    case "stats":
      return { id, blockType: "stats", heading: pick(b.heading), items: b.items.map((it, i) => ({ id: rowId(prev?.items, i), value: it.value, label: pick(it.label) })) };
    case "steps":
      return { id, blockType: "steps", heading: pick(b.heading), intro: pick(b.intro), items: b.items.map((it, i) => ({ id: rowId(prev?.items, i), title: pick(it.title), body: pick(it.body), when: pick(it.when) })) };
    case "people": {
      const found = await payload.find({ collection: "people", where: { slug: { in: b.people } }, limit: 100, depth: 0 });
      const ids = b.people.map((slug) => found.docs.find((d: any) => d.slug === slug)?.id).filter(Boolean);
      return { id, blockType: "people", heading: pick(b.heading), intro: pick(b.intro), people: ids };
    }
    case "logos":
      return { id, blockType: "logos", heading: pick(b.heading), items: await Promise.all(b.items.map(async (it, i) => ({ id: rowId(prev?.items, i), name: it.name, href: it.href, logo: await media(it.logo) }))) };
    case "cards":
      return { id, blockType: "cards", heading: pick(b.heading), intro: pick(b.intro), items: await Promise.all(b.items.map(async (it, i) => ({ id: rowId(prev?.items, i), title: pick(it.title), body: pick(it.body), image: await media(it.image), href: it.href }))) };
    case "embed":
      return { id, blockType: "embed", heading: pick(b.heading), url: b.url, title: pick(b.title), caption: pick(b.caption) };
    case "events":
      return { id, blockType: "events", heading: pick(b.heading), kind: b.kind, limit: b.limit };
    case "contact":
      return { id, blockType: "contact", heading: pick(b.heading), intro: pick(b.intro), items: b.items.map((it, i) => ({ id: rowId(prev?.items, i), channel: it.channel, label: pick(it.label), value: it.value, href: it.href })) };
  }
}

try {
  await main();
  process.exit(0);
} catch (err) {
  console.error(err);
  process.exit(1);
}
