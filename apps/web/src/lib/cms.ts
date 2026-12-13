/**
 * Payload CMS → content snapshot adapter.
 *
 * Fetches every collection/global through Payload's REST API with `locale=all`, which returns
 * localised fields as `{ en, de }` objects, the same shape as the committed snapshot.
 * Rich text stays Lexical JSON (rendered by lib/richtext.ts). Only published documents are
 * returned to anonymous requests (see the CMS access rules).
 */
import type * as T from "@gasb/content/types";

type Doc = Record<string, any>;

async function get(base: string, path: string): Promise<any> {
  const url = `${base.replace(/\/$/, "")}/api/${path}`;
  const res = await fetch(url, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res.json();
}

async function all(base: string, collection: string, sort = "-createdAt"): Promise<Doc[]> {
  const out: Doc[] = [];
  let page = 1;
  for (;;) {
    const r = await get(base, `${collection}?locale=all&depth=2&limit=200&page=${page}&sort=${sort}`);
    out.push(...r.docs);
    if (!r.hasNextPage) break;
    page++;
  }
  return out;
}

const blank = (x: any) => x === null || x === undefined || x === "";
/** Localised value from a `locale=all` response. Empty optional fields come back as {}, null or { en: null }. */
const L = <X = string>(v: any): T.L<X> | undefined => {
  if (blank(v)) return undefined;
  if (typeof v === "object" && !Array.isArray(v)) {
    if ("en" in v || "de" in v) return blank(v.en) && blank(v.de) ? undefined : (v as T.L<X>);
    if (Object.keys(v).length === 0) return undefined;
  }
  return { en: v } as T.L<X>;
};
const Lreq = <X = string>(v: any, fallback: any = ""): T.L<X> => L<X>(v) ?? ({ en: fallback } as T.L<X>);
const day = (d?: string | null) => (d ? String(d).slice(0, 10) : undefined);

function img(m: any): T.Img | undefined {
  if (!m || typeof m !== "object" || !m.url) return undefined;
  const wide = m.sizes?.wide?.url ? m.sizes.wide : m;
  return { src: wide.url, width: wide.width ?? m.width, height: wide.height ?? m.height, alt: Lreq(m.alt), credit: m.credit ?? undefined };
}

const slugOf = (rel: any) => (rel && typeof rel === "object" ? rel.slug : undefined);

const link = (l: Doc | undefined) => (l?.href ? { label: Lreq(l.label), href: l.href } : undefined);

function block(b: Doc): T.Block | null {
  switch (b.blockType) {
    case "richText":
      return { type: "richText", body: Lreq(b.body) };
    case "features":
      return { type: "features", heading: L(b.heading), intro: L(b.intro), items: (b.items ?? []).map((i: Doc) => ({ title: Lreq(i.title), body: Lreq(i.body), icon: i.icon ?? undefined, href: i.href ?? undefined })) };
    case "formats":
      return { type: "formats", heading: L(b.heading), items: (b.items ?? []).map((i: Doc) => ({ title: Lreq(i.title), body: Lreq(i.body), logo: img(i.logo), href: i.href ?? undefined, cta: L(i.cta) })) };
    case "cta":
      return {
        type: "cta",
        heading: Lreq(b.heading),
        body: L(b.body),
        primary: b.primary?.href ? { label: Lreq(b.primary.label), href: b.primary.href } : undefined,
        secondary: b.secondary?.href ? { label: Lreq(b.secondary.label), href: b.secondary.href } : undefined,
      };
    case "faq":
      return { type: "faq", heading: L(b.heading), items: (b.items ?? []).map((i: Doc) => ({ q: Lreq(i.q), a: Lreq(i.a) })) };
    case "quote":
      return { type: "quote", quote: Lreq(b.quote), author: b.author ?? undefined, role: L(b.role) };
    case "positions":
      return {
        type: "positions",
        heading: Lreq(b.heading),
        intro: L(b.intro),
        source: L(b.source),
        questions: (b.questions ?? []).map((q: Doc) => ({ title: Lreq(q.title), question: Lreq(q.question), answers: (q.answers ?? []).map((a: Doc) => ({ party: a.party, answer: Lreq(a.answer) })) })),
      };
    case "postList":
      return { type: "postList", heading: Lreq(b.heading), category: slugOf(b.category) ?? "", limit: b.limit ?? 6 };
    case "hero":
      return { type: "hero", heading: Lreq(b.heading), body: L(b.body), image: img(b.image), primary: link(b.primary), secondary: link(b.secondary) };
    case "split":
      return { type: "split", heading: L(b.heading), rows: (b.rows ?? []).map((r: Doc) => ({ title: Lreq(r.title), body: Lreq(r.body), image: img(r.image), link: link(r.link) })) };
    case "stats":
      return { type: "stats", heading: L(b.heading), items: (b.items ?? []).map((i: Doc) => ({ value: String(i.value ?? ""), label: Lreq(i.label) })) };
    case "steps":
      return { type: "steps", heading: L(b.heading), intro: L(b.intro), items: (b.items ?? []).map((i: Doc) => ({ title: Lreq(i.title), body: L(i.body), when: L(i.when) })) };
    case "people":
      return { type: "people", heading: L(b.heading), intro: L(b.intro), people: (b.people ?? []).map(slugOf).filter(Boolean) };
    case "logos":
      return { type: "logos", heading: L(b.heading), items: (b.items ?? []).map((i: Doc) => ({ name: i.name, logo: img(i.logo), href: i.href ?? undefined })) };
    case "cards":
      return { type: "cards", heading: L(b.heading), intro: L(b.intro), items: (b.items ?? []).map((i: Doc) => ({ title: Lreq(i.title), body: L(i.body), image: img(i.image), href: i.href ?? undefined })) };
    case "embed":
      return { type: "embed", heading: L(b.heading), url: b.url, title: Lreq(b.title), caption: L(b.caption) };
    case "events":
      return { type: "events", heading: Lreq(b.heading), kind: b.kind ?? undefined, limit: b.limit ?? 4 };
    case "contact":
      return { type: "contact", heading: L(b.heading), intro: L(b.intro), items: (b.items ?? []).map((i: Doc) => ({ channel: i.channel, label: Lreq(i.label), value: i.value, href: i.href })) };
    default:
      return null;
  }
}

export async function loadFromCms(base: string, _fallback?: T.Snapshot): Promise<T.Snapshot> {
  const [settings, home, membership, categories, posts, events, conferences, people, labs, programs, partners, jobs, pages, redirects, chapters, glossary, milestones, applications, faqs, quiz] = await Promise.all([
    get(base, "globals/settings?locale=all&depth=1"),
    get(base, "globals/home?locale=all&depth=1"),
    get(base, "globals/membership?locale=all&depth=1"),
    all(base, "categories", "slug"),
    all(base, "posts", "-date"),
    all(base, "events", "-start"),
    all(base, "conferences", "-year"),
    all(base, "people", "order"),
    all(base, "labs", "city"),
    all(base, "programs", "city"),
    all(base, "partners", "createdAt"),
    all(base, "jobs", "-published"),
    all(base, "pages", "slug"),
    all(base, "redirects", "from"),
    all(base, "guide-chapters", "order"),
    all(base, "glossary", "slug"),
    all(base, "milestones", "year"),
    all(base, "applications", "createdAt"),
    all(base, "faqs", "createdAt"),
    all(base, "quiz", "createdAt"),
  ]);

  const doc = (x: Doc | undefined) => (x && x.label ? { label: Lreq(x.label), href: x.file?.url ?? x.href } : undefined);

  return {
    settings: {
      name: settings.name,
      legalName: settings.legalName,
      germanName: settings.germanName,
      tagline: Lreq(settings.tagline),
      description: Lreq(settings.description),
      email: settings.email,
      address: { street: settings.address?.street ?? "", postalCode: settings.address?.postalCode ?? "", city: settings.address?.city ?? "", country: Lreq(settings.address?.country) },
      register: { court: settings.register?.court ?? "", number: settings.register?.number ?? "", taxNumber: settings.register?.taxNumber ?? undefined },
      board: (settings.board ?? []).map((b: Doc) => ({ name: b.name, role: Lreq(b.role) })),
      editorial: settings.editorial ?? [],
      social: (settings.social ?? []).map((s: Doc) => ({ platform: s.platform, url: s.url, handle: s.handle ?? undefined })),
      memberPortalUrl: settings.memberPortalUrl,
      membershipFormUrl: settings.membershipFormUrl,
      statutes: doc(settings.statutes),
      sepaForm: doc(settings.sepaForm),
      announcement: settings.announcement ? { enabled: !!settings.announcement.enabled, text: Lreq(settings.announcement.text), href: settings.announcement.href ?? undefined } : undefined,
    },
    home: {
      heroTitle: Lreq(home.heroTitle),
      heroBody: Lreq(home.heroBody),
      pillars: (home.pillars ?? []).map((p: Doc) => ({ title: Lreq(p.title), body: Lreq(p.body), href: p.href, linkLabel: Lreq(p.linkLabel) })),
    },
    membership: {
      intro: Lreq(membership.intro),
      benefits: (membership.benefits ?? []).map((b: Doc) => ({ title: Lreq(b.title), body: Lreq(b.body) })),
      fees: (membership.fees ?? []).map((f: Doc) => ({ label: Lreq(f.label), amount: f.amount, note: L(f.note) })),
      active: Lreq(membership.active),
      contact: { name: Lreq(membership.contact?.name), email: membership.contact?.email ?? "" },
    },
    categories: categories.map((c) => ({ slug: c.slug, name: Lreq(c.name), description: L(c.description) })),
    posts: posts.map((p) => ({
      slug: p.slug,
      title: Lreq(p.title),
      excerpt: Lreq(p.excerpt),
      body: Lreq(p.body),
      date: p.date,
      updated: p.updatedAt,
      categories: (p.categories ?? []).map(slugOf).filter(Boolean),
      tags: p.tags ?? [],
      author: p.author ?? undefined,
      image: img(p.image),
      legacyUrl: p.legacyUrl ?? "",
    })),
    events: events.map((e) => ({
      slug: e.slug,
      title: Lreq(e.title),
      summary: Lreq(e.summary),
      body: Lreq(e.body),
      start: day(e.start),
      end: day(e.end),
      timeLabel: e.timeLabel ?? undefined,
      venue: e.venue ?? undefined,
      city: e.city ?? undefined,
      country: e.country ?? undefined,
      format: e.format,
      kind: e.kind,
      website: e.website ?? undefined,
      image: img(e.image),
      tags: e.tags ?? [],
      legacyUrl: e.legacyUrl ?? "",
    })),
    conferences: conferences.map((c) => ({
      slug: c.slug,
      edition: c.edition ?? 0,
      title: Lreq(c.title),
      year: c.year,
      dateLabel: Lreq(c.dateLabel),
      start: day(c.start),
      end: day(c.end),
      city: c.city ?? undefined,
      venue: c.venue ?? undefined,
      summary: Lreq(c.summary),
      topics: c.topics ?? [],
      keynotes: (c.keynotes ?? []).map((k: Doc) => ({ name: k.name, affiliation: k.affiliation ?? undefined, url: k.url ?? undefined, photo: img(k.photo) })),
      image: img(c.image),
      website: c.website ?? undefined,
    })),
    people: people.map((p) => ({
      slug: p.slug,
      name: p.name,
      role: L(p.role),
      group: p.group,
      affiliation: p.affiliation ?? undefined,
      bio: L(p.bio),
      photo: img(p.photo),
      email: p.email ?? undefined,
      linkedin: p.linkedin ?? undefined,
      x: p.x ?? undefined,
      website: p.website ?? undefined,
      offices: p.offices?.length ? p.offices.map((o: any) => ({ title: Lreq(o.title), from: o.from, to: o.to ?? o.from })) : undefined,
      order: p.order ?? 0,
    })),
    labs: labs.map((l) => ({
      slug: l.slug,
      pi: l.pi,
      institute: l.institute,
      address: l.address ?? undefined,
      city: l.city,
      postalCode: l.postalCode ?? undefined,
      lat: l.lat,
      lng: l.lng,
      description: Lreq(l.description),
      photo: img(l.photo),
      website: l.website ?? undefined,
      email: l.email ?? undefined,
    })),
    programs: programs.map((p) => {
      const facts = (rows: Doc[] = []) => rows.map((f) => ({ label: Lreq(f.label), value: Lreq(f.value), links: f.links?.length ? f.links.map((l: Doc) => ({ text: l.text, href: l.href })) : undefined }));
      return {
        slug: p.slug,
        university: p.university,
        city: p.city,
        lat: p.lat,
        lng: p.lng,
        degree: p.degree,
        duration: p.duration ?? undefined,
        language: L(p.language),
        synbioFocus: L(p.synbioFocus),
        topics: p.topics ?? [],
        website: p.website ?? undefined,
        facts: facts(p.facts),
        synbioFacts: facts(p.synbioFacts),
        contact: facts(p.contact),
      };
    }),
    partners: partners.map((p) => ({ slug: p.slug, name: p.name, url: p.url ?? undefined, logo: img(p.logo), kind: p.kind, description: L(p.description) })),
    jobs: jobs
      .filter((j) => j.status === "published")
      .map((j) => ({ slug: j.slug ?? String(j.id), title: j.title, organization: j.organization, location: j.location ?? undefined, type: j.type, url: j.url ?? undefined, deadline: day(j.deadline), description: j.description ? { en: j.description } : undefined, published: j.published ?? j.updatedAt })),
    pages: pages.map((p) => ({ slug: p.slug, title: Lreq(p.title), intro: L(p.intro), blocks: (p.blocks ?? []).map(block).filter(Boolean) as T.Block[], seo: p.seoDescription ? { description: L(p.seoDescription) } : undefined, legacyUrl: p.legacyUrl ?? undefined, noindex: p.noindex || undefined })),
    redirects: redirects.map((r) => ({ from: r.from, to: r.to })),
    guide: {
      chapters: chapters.map((c) => ({
        slug: c.slug,
        order: c.order,
        title: Lreq(c.title),
        summary: Lreq(c.summary),
        body: Lreq(c.body),
        interactive: c.interactive ?? undefined,
        readingMinutes: c.readingMinutes ?? 5,
        keyIdeas: Lreq<string[]>(c.keyIdeas, []),
        sources: (c.sources ?? []).map((s: Doc) => ({ label: s.label, url: s.url })),
      })),
      glossary: glossary.map((g) => ({ slug: g.slug, term: Lreq(g.term), definition: Lreq(g.definition), related: g.related ?? [], chapter: g.chapter ?? undefined })),
      milestones: milestones.map((m) => ({ year: m.year, title: Lreq(m.title), body: Lreq(m.body), category: m.category, source: m.source ?? undefined })),
      applications: applications.map((a) => ({ slug: a.slug, sector: a.sector, title: Lreq(a.title), body: Lreq(a.body), example: a.example ?? "", where: a.where ?? undefined, maturity: a.maturity, source: a.source ?? undefined })),
      faqs: faqs.map((f) => ({ slug: f.slug, topic: f.topic, q: Lreq(f.q), a: Lreq(f.a) })),
      quiz: quiz.map((x) => ({ slug: x.slug, verdict: x.verdict, statement: Lreq(x.statement), explanation: Lreq(x.explanation), source: x.source ?? undefined })),
    },
  } satisfies T.Snapshot;
}
