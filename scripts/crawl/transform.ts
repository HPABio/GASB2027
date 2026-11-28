/**
 * GASB site crawler — step 2: transform raw crawl into clean JSON + Markdown.
 *
 * Usage: bun run scripts/crawl/transform.ts [rawDir=data/crawl/raw] [outDir=data/crawl]
 *
 * Output
 *   <out>/json/site.json             site identity, navigation menus, footer, languages
 *   <out>/json/pages.json            every page (en + de) with sections/blocks + markdown
 *   <out>/json/posts.json            news posts (en + de) with WP metadata
 *   <out>/json/events.json           calendar events (en + de) with dates from schema.org
 *   <out>/json/team.json             steering team + advisory board
 *   <out>/json/labs.json             SynBio labs in Germany
 *   <out>/json/master-programs.json  SynBio Master Atlas programs + map markers
 *   <out>/json/media.json            media library (alt, caption, sizes, local file)
 *   <out>/json/taxonomies.json       categories, tags, event categories
 *   <out>/json/redirects.json        old URL → new route map for the migration
 *   <out>/markdown/{en,de}/{pages,posts,events}/*.md
 *   <out>/INDEX.md                   human-readable inventory
 */
import { mkdir, readdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import * as cheerio from "cheerio";
import type { CheerioAPI, Cheerio } from "cheerio";
import type { AnyNode, Element } from "domhandler";
import TurndownService from "turndown";
// @ts-expect-error — no types published
import { gfm } from "turndown-plugin-gfm";

const RAW = process.argv[2] ?? "data/crawl/raw";
const OUT = process.argv[3] ?? "data/crawl";
const BASE = "https://gasb.de";

// ------------------------------------------------------------------ helpers
const td = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced", bulletListMarker: "-", emDelimiter: "_", strongDelimiter: "**", linkStyle: "inlined" });
td.use(gfm);
td.remove(["script", "style", "noscript", "iframe", "form", "button", "svg"]);
td.addRule("emptyLinks", { filter: (n) => n.nodeName === "A" && !n.textContent?.trim() && !(n as HTMLElement).querySelector?.("img"), replacement: () => "" });

const readJson = async <T = any>(p: string): Promise<T> => (await Bun.file(join(RAW, p)).json()) as T;
const decode = (s: string) => cheerio.load(`<x>${s}</x>`)("x").text();
const clean = (s?: string | null) => (s ?? "").replace(/ /g, " ").replace(/[ \t]+/g, " ").replace(/\s*\n\s*/g, "\n").trim();
const oneLine = (s?: string | null) => clean(s).replace(/\s+/g, " ");
const canonUrl = (u?: string) => (u ? u.replace(/^http:/, "https:").replace("://www.gasb.de", "://gasb.de") : u);

async function out(path: string, data: unknown) {
  const full = join(OUT, path);
  await mkdir(dirname(full), { recursive: true });
  await writeFile(full, typeof data === "string" ? data : JSON.stringify(data, null, 2) + "\n");
}

function pathOf(url: string) {
  const p = new URL(url).pathname;
  return p.endsWith("/") ? p : p + "/";
}
function langOf(path: string): "en" | "de" {
  return path === "/de/" || path.startsWith("/de/") ? "de" : "en";
}
function enPath(path: string) {
  return langOf(path) === "de" ? path.replace(/^\/de/, "") || "/" : path;
}

/** Fix the size-suffixed WP image URL (…-300x300.jpg) back to the original upload. */
function originalUpload(src: string) {
  return canonUrl(src)!.replace(/-\d{2,4}x\d{2,4}(?=\.[a-z]{3,4}$)/i, "");
}
/** Prefer the original upload when it exists in the media library; otherwise keep the thumb. */
let knownUploads = new Set<string>();
function originalUploadIfThumb(src: string) {
  const orig = originalUpload(src);
  return knownUploads.has(orig) ? orig : canonUrl(src)!;
}

/** Split "past conferences" markdown into structured conference records. */
function parseConferences(md: string) {
  const all = md.split(/\n(?=# )/);
  // banners sit right *before* each conference heading, so take the last image of the previous chunk
  const lastImage = (chunk?: string) => [...(chunk ?? "").matchAll(/!\[[^\]]*\]\(([^ )]+)/g)].pop()?.[1];
  const parts = all.map((p, i) => ({ p, image: lastImage(all[i - 1]) })).filter(({ p }) => /^# .*(GASB|GCSB|Conference)/i.test(p) && !/^# Past Conferences/i.test(p));
  return parts.map(({ p, image }) => {
    const lines = p.split("\n");
    const title = lines[0]!.replace(/^#\s*/, "").replace(/\*\*/g, "").trim();
    const date = lines.find((l) => /\b(19|20)\d{2}\b/.test(l) && /(January|February|March|April|May|June|July|August|September|October|November|December)/.test(l))?.trim();
    const lists: Record<string, string[]> = {};
    let key = "";
    const prose: string[] = [];
    for (const l of lines.slice(1)) {
      const k = l.match(/^\**([A-Z][A-Za-z &]+):\**\s*$/);
      if (k) {
        key = k[1]!.trim();
        lists[key] = [];
        continue;
      }
      const li = l.match(/^-\s+(.*)$/);
      if (li && key) lists[key]!.push(li[1]!.trim());
      else if (l.trim() && !l.startsWith("!") && l.trim() !== date) {
        key = "";
        prose.push(l.trim());
      }
    }
    const year = Number(title.match(/(20\d{2})/)?.[1] ?? date?.match(/(20\d{2})/)?.[1]);
    return { title, year: year || undefined, date, summary: prose.join("\n\n") || undefined, topics: lists["Topics"], breakoutSessions: lists["Breakout Sessions"], keynotes: lists["Keynote speakers"] ?? lists["Keynote Speakers"], image };
  });
}

function mdFrom($: CheerioAPI, el: Cheerio<AnyNode>) {
  const c = el.clone();
  c.find("script,style,noscript,svg,.et_pb_divider,.et_pb_space,.et_parallax_bg_wrap,.et_pb_section_video_bg,.mec-event-export-module,.mec-events-meta-group-countdown").remove();
  c.find("[style]").removeAttr("style");
  c.find("img").each((_, img) => {
    const $img = $(img);
    $img.removeAttr("srcset").removeAttr("sizes");
    const src = $img.attr("src");
    if (src?.startsWith("data:")) {
      const real = $img.attr("data-src") ?? $img.attr("data-lazy-src");
      if (real) $img.attr("src", real);
      else $img.remove();
    }
  });
  const html = $.html(c);
  return td
    .turndown(html)
    .replace(/\n{3,}/g, "\n\n")
    .replace(/^\s*(&nbsp;|\\)\s*$/gm, "")
    .trim();
}

// ------------------------------------------------------------------ Divi blocks
type Block =
  | { type: "heading"; level: number; text: string }
  | { type: "richText"; markdown: string }
  | { type: "image"; src: string; alt?: string; href?: string }
  | { type: "button"; label: string; href?: string }
  | { type: "blurb"; title?: string; markdown?: string; image?: string; href?: string }
  | { type: "person"; name: string; position?: string; image?: string; bio?: string; links: { kind: string; href: string }[] }
  | { type: "toggle"; title: string; markdown: string }
  | { type: "tabs"; tabs: { title: string; markdown: string }[] }
  | { type: "slider"; slides: { title?: string; markdown?: string; image?: string; button?: { label: string; href?: string } }[] }
  | { type: "cta"; title?: string; markdown?: string; button?: { label: string; href?: string } }
  | { type: "pricing"; tables: { title?: string; subtitle?: string; price?: string; currency?: string; frequency?: string; features: string[]; button?: { label: string; href?: string } }[] }
  | { type: "hero"; title?: string; subtitle?: string; markdown?: string; buttons: { label: string; href?: string }[]; image?: string }
  | { type: "countdown"; title?: string; date?: string }
  | { type: "social"; links: { network: string; href: string }[] }
  | { type: "embed"; html: string }
  | { type: "postGrid"; posts: { title: string; href?: string; image?: string; excerpt?: string; date?: string }[] }
  | { type: "events"; items: { title: string; href?: string; date?: string }[] }
  | { type: "form"; kind: string; fields: string[] };

const btn = ($: CheerioAPI, a: Cheerio<AnyNode>) => (a.length ? { label: oneLine(a.first().text()), href: canonUrl(a.first().attr("href")) } : undefined);

function imgSrc($: CheerioAPI, img: Cheerio<AnyNode>) {
  const s = img.attr("data-src") ?? img.attr("data-lazy-src") ?? img.attr("src");
  return s && !s.startsWith("data:") ? canonUrl(s) : undefined;
}

function moduleToBlock($: CheerioAPI, el: Element): Block | Block[] | null {
  const m = $(el);
  const cls = m.attr("class") ?? "";
  const has = (c: string) => new RegExp(`(^|\\s)${c}(\\s|$)`).test(cls);

  if (has("et_pb_text")) {
    const inner = m.find(".et_pb_text_inner").first();
    const md = mdFrom($, inner.length ? inner : m);
    return md ? { type: "richText", markdown: md } : null;
  }
  if (has("et_pb_heading")) {
    const h = m.find("h1,h2,h3,h4,h5,h6").first();
    return h.length ? { type: "heading", level: Number(h.prop("tagName")!.slice(1)), text: oneLine(h.text()) } : null;
  }
  if (has("et_pb_image")) {
    const img = m.find("img").first();
    const src = imgSrc($, img);
    return src ? { type: "image", src, alt: img.attr("alt") || undefined, href: canonUrl(m.find("a").first().attr("href")) } : null;
  }
  if (has("et_pb_button_module_wrapper") || has("et_pb_button")) {
    const a = m.is("a") ? m : m.find("a.et_pb_button").first();
    const b = btn($, a);
    return b?.label ? { type: "button", ...b } : null;
  }
  if (has("et_pb_blurb")) {
    return {
      type: "blurb",
      title: oneLine(m.find(".et_pb_module_header").first().text()) || undefined,
      markdown: mdFrom($, m.find(".et_pb_blurb_description").first()) || undefined,
      image: imgSrc($, m.find(".et_pb_main_blurb_image img").first()),
      href: canonUrl(m.find(".et_pb_module_header a, .et_pb_main_blurb_image a").first().attr("href")),
    };
  }
  if (has("et_pb_team_member")) {
    const links = m
      .find(".et_pb_member_social_links a")
      .map((_, a) => {
        const href = ($(a).attr("href") ?? "").trim().replace(/%20$/, "");
        const kind = href.startsWith("mailto:") ? "email" : /linkedin/.test(href) ? "linkedin" : /twitter|x\.com/.test(href) ? "x" : /orcid/.test(href) ? "orcid" : /scholar/.test(href) ? "scholar" : "website";
        return { kind, href: href.startsWith("mailto:") ? href.replace(/%20/g, "") : href };
      })
      .get()
      .filter((l) => l.href && l.href !== "#");
    const descClone = m.find(".et_pb_team_member_description").first().clone();
    descClone.find(".et_pb_module_header,.et_pb_member_position,.et_pb_member_social_links").remove();
    return {
      type: "person",
      name: oneLine(m.find(".et_pb_module_header").first().text()),
      position: oneLine(m.find(".et_pb_member_position").first().text()) || undefined,
      image: imgSrc($, m.find(".et_pb_team_member_image img").first()),
      bio: mdFrom($, descClone) || undefined,
      links,
    };
  }
  if (has("et_pb_toggle")) {
    return { type: "toggle", title: oneLine(m.find(".et_pb_toggle_title").first().text()), markdown: mdFrom($, m.find(".et_pb_toggle_content").first()) };
  }
  if (has("et_pb_accordion")) {
    return m
      .find(".et_pb_toggle")
      .map((_, t) => ({ type: "toggle" as const, title: oneLine($(t).find(".et_pb_toggle_title").first().text()), markdown: mdFrom($, $(t).find(".et_pb_toggle_content").first()) }))
      .get();
  }
  if (has("et_pb_tabs")) {
    const titles = m.find(".et_pb_tabs_controls li").map((_, li) => oneLine($(li).text())).get();
    const tabs = m
      .find(".et_pb_tab")
      .map((i, t) => ({ title: titles[i] ?? `Tab ${i + 1}`, markdown: mdFrom($, $(t).find(".et_pb_tab_content").first()) }))
      .get();
    return { type: "tabs", tabs };
  }
  if (has("et_pb_slider")) {
    const slides = m
      .find(".et_pb_slide")
      .map((_, s) => {
        const $s = $(s);
        const contentEl = $s.find(".et_pb_slide_content").first();
        return {
          title: oneLine($s.find(".et_pb_slide_title").first().text()) || undefined,
          markdown: contentEl.length ? mdFrom($, contentEl) || undefined : undefined,
          image: imgSrc($, $s.find(".et_pb_slide_image img").first()),
          button: btn($, $s.find("a.et_pb_more_button")),
        };
      })
      .get();
    return { type: "slider", slides };
  }
  if (has("et_pb_promo")) {
    return {
      type: "cta",
      title: oneLine(m.find(".et_pb_module_header").first().text()) || undefined,
      markdown: mdFrom($, m.find(".et_pb_promo_description").first().clone().find(".et_pb_module_header").remove().end()) || undefined,
      button: btn($, m.find("a.et_pb_promo_button, a.et_pb_button")),
    };
  }
  if (has("et_pb_pricing")) {
    const tables = m
      .find(".et_pb_pricing_table")
      .map((_, t) => {
        const $t = $(t);
        return {
          title: oneLine($t.find(".et_pb_pricing_title").text()) || undefined,
          subtitle: oneLine($t.find(".et_pb_best_value").text()) || undefined,
          currency: oneLine($t.find(".et_pb_dollar_sign").text()) || undefined,
          price: oneLine($t.find(".et_pb_sum").text()) || undefined,
          frequency: oneLine($t.find(".et_pb_frequency").text()).replace(/^\//, "") || undefined,
          features: $t
            .find(".et_pb_pricing_content li")
            .map((_, li) => oneLine($(li).text()))
            .get()
            .filter(Boolean),
          button: btn($, $t.find("a.et_pb_pricing_table_button")),
        };
      })
      .get();
    return { type: "pricing", tables };
  }
  if (has("et_pb_fullwidth_header")) {
    return {
      type: "hero",
      title: oneLine(m.find(".et_pb_module_header").first().text()) || undefined,
      subtitle: oneLine(m.find(".et_pb_fullwidth_header_subhead").first().text()) || undefined,
      markdown: mdFrom($, m.find(".et_pb_header_content_wrapper").first()) || undefined,
      buttons: m.find("a.et_pb_button").map((_, a) => btn($, $(a))!).get(),
      image: imgSrc($, m.find(".header-image img, .header-logo").first()),
    };
  }
  if (has("et_pb_countdown_timer")) {
    const end = m.attr("data-end-timestamp");
    return { type: "countdown", title: oneLine(m.find(".title").text()) || undefined, date: end ? new Date(Number(end) * 1000).toISOString() : undefined };
  }
  if (has("et_pb_social_media_follow")) {
    return {
      type: "social",
      links: m
        .find("a.icon, a.et_pb_social_network_link, li a")
        .map((_, a) => ({ network: oneLine($(a).attr("title") ?? $(a).text()).replace(/^Follow on /, ""), href: $(a).attr("href") ?? "" }))
        .get()
        .filter((l) => l.href && l.href !== "#"),
    };
  }
  if (has("et_pb_code")) {
    const html = (m.find(".et_pb_code_inner").html() ?? "").trim();
    return html ? { type: "embed", html: html.slice(0, 4000) } : null;
  }
  if (has("et_pb_blog")) {
    const posts = m
      .find("article")
      .map((_, a) => ({
        title: oneLine($(a).find(".entry-title").text()),
        href: canonUrl($(a).find(".entry-title a").attr("href")),
        image: imgSrc($, $(a).find("img").first()),
        excerpt: oneLine($(a).find(".post-content-inner, .post-content").text()) || undefined,
        date: oneLine($(a).find(".published").text()) || undefined,
      }))
      .get();
    return { type: "postGrid", posts };
  }
  return null;
}

function extractSections($: CheerioAPI, root: Cheerio<AnyNode>) {
  const sections: { label?: string; background?: string; blocks: Block[] }[] = [];
  const sectionEls = root.find(".et_pb_section").filter((_, s) => $(s).parents(".et_pb_section").length === 0);
  sectionEls.each((_, s) => {
    const blocks: Block[] = [];
    $(s)
      .find(".et_pb_module")
      .each((_, el) => {
        // only outermost modules (sliders/accordions/tabs/pricing contain nested ones)
        if ($(el).parents(".et_pb_module").length) return;
        const b = moduleToBlock($, el as Element);
        if (Array.isArray(b)) blocks.push(...b);
        else if (b) blocks.push(b);
      });
    const bgStyle = $(s).attr("style") ?? "";
    const bg = bgStyle.match(/url\(([^)]+)\)/)?.[1];
    if (blocks.length) sections.push({ blocks, background: bg ? canonUrl(bg.replace(/['"]/g, "")) : undefined });
  });
  return sections;
}

// ------------------------------------------------------------------ page parsing
type Page = {
  kind: "page" | "post" | "event" | "archive";
  wpId?: number;
  lang: "en" | "de";
  path: string;
  enPath: string;
  url: string;
  slug: string;
  title: string;
  seo: { title?: string; description?: string; ogImage?: string; ogType?: string; canonical?: string; robots?: string };
  modified?: string;
  sections: ReturnType<typeof extractSections>;
  markdown: string;
  images: { src: string; alt?: string }[];
  links: { href: string; text: string }[];
  jsonLd: unknown[];
};

function parsePage(html: string, url: string): Page {
  const $ = cheerio.load(html);
  const path = pathOf(url);
  const lang = langOf(path);
  const bodyCls = $("body").attr("class") ?? "";
  const wpId = Number(bodyCls.match(/(?:page-id|postid)-(\d+)/)?.[1]) || undefined;
  const kind: Page["kind"] = /single-mec-events/.test(bodyCls) ? "event" : /single-post/.test(bodyCls) ? "post" : /(archive|author|category|tag|paged|blog|post-type-archive)/.test(bodyCls) && !/page-template/.test(bodyCls) ? "archive" : "page";

  const jsonLd = $('script[type="application/ld+json"]')
    .map((_, s) => {
      try {
        return JSON.parse($(s).text());
      } catch {
        return null;
      }
    })
    .get()
    .filter(Boolean);

  const main = $("#main-content").first();
  main.find(".et-l--header,.et-l--footer,#moove_gdpr_cookie_info_bar,.gdpr_lightbox,.lwp-cookie,script,style,noscript").remove();
  main.find(".trp-language-switcher, .trp-floating-switcher").remove();

  const title =
    oneLine(main.find("h1").first().text()) ||
    oneLine($('meta[property="og:title"]').attr("content")) ||
    oneLine($("title").text()).replace(/ - GASB$/, "");

  const images = main
    .find("img")
    .map((_, img) => ({ src: imgSrc($, $(img))!, alt: $(img).attr("alt") || undefined }))
    .get()
    .filter((i) => i.src);
  const links = main
    .find("a[href]")
    .map((_, a) => ({ href: canonUrl($(a).attr("href"))!, text: oneLine($(a).text()) }))
    .get()
    .filter((l) => l.href && !l.href.startsWith("#") && !l.href.startsWith("javascript"));

  const sections = extractSections($, main);
  const markdown = mdFrom($, main);

  return {
    kind,
    wpId,
    lang,
    path,
    enPath: enPath(path),
    url: BASE + path,
    slug: path.split("/").filter(Boolean).pop() ?? "home",
    title,
    seo: {
      title: oneLine($("title").text()) || undefined,
      description: $('meta[name="description"]').attr("content") || $('meta[property="og:description"]').attr("content") || undefined,
      ogImage: canonUrl($('meta[property="og:image"]').attr("content")) || undefined,
      ogType: $('meta[property="og:type"]').attr("content") || undefined,
      canonical: canonUrl($('link[rel="canonical"]').attr("href")) || undefined,
      robots: $('meta[name="robots"]').attr("content") || undefined,
    },
    modified: $('meta[property="article:modified_time"]').attr("content") || undefined,
    sections,
    markdown,
    images,
    links,
    jsonLd,
  };
}

function parseEventDetails(html: string) {
  const $ = cheerio.load(html);
  const box = $(".mec-event-info-desktop").first();
  const dd = (sel: string) => oneLine(box.find(sel).first().text()) || undefined;
  const ld = $('script[type="application/ld+json"]')
    .map((_, s) => {
      try {
        return JSON.parse($(s).text());
      } catch {
        return null;
      }
    })
    .get()
    .find((j: any) => j?.["@type"] === "Event") as any;
  const gcal = $("a.mec-events-gcal").first().attr("href") ?? "";
  const dates = decodeURIComponent(gcal.match(/dates=([^&]+)/)?.[1] ?? "");
  const [gStart, gEnd] = dates.split("/");
  const toIso = (g?: string) => (g && /^\d{8}T\d{6}Z$/.test(g) ? `${g.slice(0, 4)}-${g.slice(4, 6)}-${g.slice(6, 8)}T${g.slice(9, 11)}:${g.slice(11, 13)}:00Z` : undefined);
  const website = $(".mec-event-website a, .mec-single-event-url a").first().attr("href") || ld?.offers?.url || undefined;
  return {
    startDate: ld?.startDate as string | undefined,
    endDate: ld?.endDate as string | undefined,
    startUtc: toIso(gStart),
    endUtc: toIso(gEnd),
    dateLabel: dd(".mec-single-event-date .mec-start-date-label") ?? dd(".mec-single-event-date dd"),
    timeLabel: dd(".mec-single-event-time dd"),
    location: dd(".mec-single-event-location dd .author, .mec-single-event-location h6") ?? (ld?.location?.name || undefined),
    address: dd(".mec-single-event-location .mec-address") ?? (ld?.location?.address || undefined),
    organizer: dd(".mec-single-event-organizer dd h6") ?? (ld?.organizer?.name || undefined),
    cost: dd(".mec-event-cost dd"),
    category: box
      .find(".mec-single-event-category dd a")
      .map((_, a) => oneLine($(a).text()))
      .get(),
    website: canonUrl(website),
    attendanceMode: ld?.eventAttendanceMode?.split("/").pop(),
    status: ld?.eventStatus?.split("/").pop(),
    description: mdFrom($, $(".mec-single-event-description").first()),
    image: canonUrl($(".mec-events-event-image img").first().attr("src")) || ld?.image || undefined,
  };
}

// ------------------------------------------------------------------ specialised extractors
function extractMasterAtlas(page: Page, html: string) {
  const $ = cheerio.load(html);
  const programs: any[] = [];
  let current: any = null;
  const cellText = (td: AnyNode) =>
    $(td)
      .find("p, br")
      .length
      ? $(td)
          .html()!
          .replace(/<br\s*\/?>/gi, "\n")
          .replace(/<\/p>/gi, "\n")
          .replace(/<[^>]+>/g, "")
          .split("\n")
          .map((l) => decode(l).replace(/\u00a0/g, " ").trim())
          .filter(Boolean)
          .join("\n")
      : oneLine($(td).text());
  $("#main-content .et_pb_module").each((_, el) => {
    if ($(el).parents(".et_pb_module").length) return;
    const m = $(el);
    const cls = m.attr("class") ?? "";
    if (/\bet_pb_toggle\b/.test(cls)) {
      current = { heading: oneLine(m.find(".et_pb_toggle_title").first().text()), texts: [] as string[], slides: [] as any[] };
      programs.push(current);
    } else if (current && /\bet_pb_text\b/.test(cls)) {
      const t = clean(m.text());
      if (t) current.texts.push(t);
    } else if (current && /\bet_pb_slider\b/.test(cls)) {
      m.find(".et_pb_slide").each((_, s) => {
        const rows = $(s)
          .find("tr")
          .map((_, tr) => {
            const tds = $(tr).children("td").toArray();
            if (tds.length < 2) return null;
            const links = $(tds[1]!)
              .find("a[href]")
              .map((_, a) => ({ text: oneLine($(a).text()), href: $(a).attr("href")! }))
              .get()
              .filter((l) => /^https?:/.test(l.href));
            return { key: oneLine($(tds[0]!).text()), value: cellText(tds[1]!), links };
          })
          .get()
          .filter(Boolean);
        current.slides.push({ title: oneLine($(s).find(".et_pb_slide_title").first().text()) || undefined, rows });
      });
    }
  });
  // map markers
  const m = html.match(/var iMapsData = (\{.*?\});\s*\n/s);
  let markers: any[] = [];
  if (m) {
    try {
      const data = JSON.parse(m[1]!);
      markers = data.data.flatMap((d: any) => (d.roundMarkers ?? []).map((r: any) => ({ id: r.id, name: r.tooltipContent, lat: Number(r.coordinates.latitude), lng: Number(r.coordinates.longitude) })));
    } catch {}
  }
  return { intro: page.sections[0]?.blocks.filter((b) => b.type === "richText").map((b: any) => b.markdown).join("\n\n"), programs: programs.filter((p) => p.slides.length), markers };
}

function extractPeople(page: Page) {
  const people: any[] = [];
  let group: string | undefined;
  for (const s of page.sections)
    for (const b of s.blocks) {
      if (b.type === "richText") {
        const h = b.markdown.match(/^#{1,4}\s+(.+)$/m);
        if (h && b.markdown.length < 160) group = h[1]!.replace(/\*\*/g, "").trim();
      }
      if (b.type === "person") people.push({ ...b, group });
    }
  return people;
}

// ------------------------------------------------------------------ main
const htmlIndex = (await readJson<any[]>("html/_pages.json")).filter((p) => p.status === 200 && p.file);
const restPages = await readJson<any[]>("api/pages.json");
const restPosts = await readJson<any[]>("api/posts.json");
const restEvents = await readJson<any[]>("api/mec-events.json");
const restMedia = await readJson<any[]>("api/media.json");
const restCats = await readJson<any[]>("api/categories.json");
const restTags = await readJson<any[]>("api/tags.json");
const restUsers = await readJson<any[]>("api/users.json");
const restMecCats = await readJson<any[]>("api/mec_category.json");
const root = await readJson<any>("api/_root.json");
const mediaManifest = await readJson<any[]>("media/_manifest.json").catch(() => [] as any[]);
knownUploads = new Set(restMedia.map((m) => canonUrl(m.source_url)!));
const localFile = new Map(mediaManifest.filter((m) => m.file).map((m) => [m.url, m.file as string]));

const pages: Page[] = [];
const rawHtml = new Map<string, string>();
for (const entry of htmlIndex) {
  const html = await Bun.file(join(RAW, entry.file)).text();
  const p = parsePage(html, entry.url);
  rawHtml.set(p.path, html);
  pages.push(p);
}
console.log(`[transform] parsed ${pages.length} html pages`);

const byId = <T extends { id: number }>(arr: T[]) => new Map(arr.map((x) => [x.id, x]));
const catById = byId(restCats);
const tagById = byId(restTags);
const userById = byId(restUsers);
const mediaById = byId(restMedia);

const mediaUrl = (id?: number) => (id ? canonUrl(mediaById.get(id)?.source_url) : undefined);

// ---- pages
const pagesOut = pages
  .filter((p) => p.kind === "page")
  .map((p) => {
    const rest = restPages.find((r) => r.id === p.wpId) ?? restPages.find((r) => pathOf(canonUrl(r.link)!) === p.enPath);
    return {
      wpId: rest?.id ?? p.wpId,
      lang: p.lang,
      path: p.path,
      enPath: p.enPath,
      slug: rest?.slug ?? p.slug,
      title: p.lang === "en" && rest ? decode(rest.title.rendered) : p.title,
      heading: p.title,
      status: rest?.status,
      template: rest?.template || undefined,
      date: rest?.date,
      modified: rest?.modified ?? p.modified,
      featuredImage: mediaUrl(rest?.featured_media),
      seo: p.seo,
      sections: p.sections,
      markdown: p.markdown,
      images: p.images,
      links: p.links,
    };
  })
  .sort((a, b) => a.path.localeCompare(b.path));

// ---- posts
const postsOut = pages
  .filter((p) => p.kind === "post")
  .map((p) => {
    const rest = restPosts.find((r) => r.id === p.wpId) ?? restPosts.find((r) => pathOf(canonUrl(r.link)!) === p.enPath);
    const $ = cheerio.load(rawHtml.get(p.path)!);
    const body = $(".et_pb_post_content, .entry-content").first();
    return {
      wpId: rest?.id,
      lang: p.lang,
      path: p.path,
      enPath: p.enPath,
      slug: rest?.slug ?? p.slug,
      title: p.lang === "en" && rest ? decode(rest.title.rendered) : p.title,
      date: rest?.date,
      modified: rest?.modified,
      author: rest ? userById.get(rest.author)?.name : undefined,
      categories: (rest?.categories ?? []).map((id: number) => catById.get(id)?.name).filter(Boolean),
      tags: (rest?.tags ?? []).map((id: number) => tagById.get(id)?.name).filter(Boolean),
      featuredImage: mediaUrl(rest?.featured_media) ?? p.seo.ogImage,
      excerpt: p.lang === "en" && rest ? oneLine(decode(rest.excerpt.rendered.replace(/<[^>]+>/g, " "))).replace(/\[[^\]]+\]/g, "").trim() : p.seo.description,
      seo: p.seo,
      sections: p.sections,
      markdown: body.length ? mdFrom($, body) : p.markdown,
      images: p.images,
      links: p.links,
    };
  })
  .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "") || a.lang.localeCompare(b.lang));

// ---- events
const eventsOut = pages
  .filter((p) => p.kind === "event" || p.path.includes("/events/") && p.path.split("/").filter(Boolean).length >= 2)
  .filter((p) => !/\/events\/$/.test(p.path))
  .map((p) => {
    const rest = restEvents.find((r) => r.id === p.wpId) ?? restEvents.find((r) => pathOf(canonUrl(r.link)!) === p.enPath);
    const details = parseEventDetails(rawHtml.get(p.path)!);
    return {
      wpId: rest?.id ?? p.wpId,
      lang: p.lang,
      path: p.path,
      enPath: p.enPath,
      slug: rest?.slug ?? p.slug,
      title: p.lang === "en" && rest ? decode(rest.title.rendered) : p.title,
      ...details,
      categories: (rest?.mec_category ?? []).map((id: number) => restMecCats.find((c) => c.id === id)?.name).filter(Boolean),
      featuredImage: mediaUrl(rest?.featured_media) ?? details.image,
      seo: p.seo,
      markdown: details.description || p.markdown,
    };
  })
  .sort((a, b) => (b.startDate ?? "").localeCompare(a.startDate ?? "") || a.lang.localeCompare(b.lang));

// ---- specialised datasets (EN + DE)
const find = (path: string) => pages.find((p) => p.path === path);
const teamOut: any = {};
for (const lang of ["en", "de"] as const) {
  const pre = lang === "de" ? "/de" : "";
  teamOut[lang] = {
    steering: extractPeople(find(`${pre}/gasb-team/`)!),
    advisory: (() => {
      const adv = find(`${pre}/advisory-board/`)!;
      const people = extractPeople(adv);
      if (people.length) return people;
      // Advisory board = image module followed by a text module "#### Name / ##### Role / Affiliation"
      const out: any[] = [];
      const usedHrefs = new Set<string>();
      let group: string | undefined;
      const blocks = adv.sections.flatMap((s) => s.blocks);
      for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i]!;
        if (b.type === "richText" && /^##\s/.test(b.markdown) && !/^#{4,}/.test(b.markdown)) group = b.markdown.replace(/[#*]/g, "").split("\n")[0]!.trim();
        if (b.type !== "image") continue;
        const t = blocks[i + 1];
        if (!t || t.type !== "richText") continue;
        const lines = t.markdown.split("\n").map((l) => l.trim()).filter(Boolean);
        const name = lines.find((l) => /^#{3,6}\s/.test(l))?.replace(/^#+\s*/, "");
        if (!name) continue;
        const rest = lines.filter((l) => !l.endsWith(name));
        const role = rest.find((l) => /^#{3,6}\s/.test(l))?.replace(/^#+\s*/, "");
        const affiliation = rest.filter((l) => !/^#/.test(l)).join(", ") || undefined;
        // the old site re-used one profile link for several people — keep only the first use
        const href = b.href && !usedHrefs.has(b.href) ? b.href : undefined;
        if (b.href) usedHrefs.add(b.href);
        out.push({ name, role, affiliation, group, image: originalUploadIfThumb(b.src), href });
        i++;
      }
      return out;
    })(),
    intro: find(`${pre}/gasb-team/`)!.sections[0]?.blocks.filter((b) => b.type === "richText").map((b: any) => b.markdown),
  };
}
const labsOut: any = {};
for (const lang of ["en", "de"] as const) {
  const p = find(`${lang === "de" ? "/de" : ""}/synbio-labs/`)!;
  labsOut[lang] = extractPeople(p).map((x) => {
    const [affiliation, ...rest] = (x.position ?? "").split(/,\s*/);
    const pc = (x.position ?? "").match(/\b(\d{5})\s+([A-ZÄÖÜ][\wäöüß.\- ]+?)(?:,|$)/);
    const KNOWN = ["Magdeburg", "Garching", "Jena", "Halle", "Biberach", "Potsdam", "Planegg", "Martinsried", "Frankfurt", "Darmstadt", "Munich", "München", "Berlin", "Heidelberg", "Hamburg", "Göttingen", "Kiel", "Bremen", "Dresden", "Mainz", "Karlsruhe", "Cologne", "Köln"];
    const fallback = KNOWN.find((c) => (x.position ?? "").includes(c));
    const norm = (c?: string) => (c === "München" ? "Munich" : c === "Köln" ? "Cologne" : c === "Planegg" || c === "Martinsried" ? "Munich" : c?.replace(/\/Main$/, ""));
    return { pi: x.name, affiliationLine: x.position, institute: affiliation, address: rest.join(", "), postalCode: pc?.[1], city: norm(pc?.[2]?.trim() ?? fallback ?? ((x.position ?? "").includes("TUM") ? "Munich" : undefined)), image: x.image, description: x.bio, links: x.links };
  });
}
const atlasOut: any = {};
for (const lang of ["en", "de"] as const) {
  const p = find(`${lang === "de" ? "/de" : ""}/synbio-masteratlas/`)!;
  atlasOut[lang] = extractMasterAtlas(p, rawHtml.get(p.path)!);
}

// ---- site-level: nav, footer, socials
const home$ = cheerio.load(rawHtml.get("/")!);
function menu(selector: string) {
  const walk = (ul: Cheerio<AnyNode>): any[] =>
    ul
      .children("li")
      .map((_, li) => {
        const a = home$(li).children("a").first();
        const sub = home$(li).children("ul");
        return { label: oneLine(a.text()), href: canonUrl(a.attr("href")), children: sub.length ? walk(sub) : undefined };
      })
      .get();
  return walk(home$(selector).first());
}
const footer = home$(".et-l--footer").first();
const site = {
  name: root.name,
  legalName: "GASB German Association for Synthetic Biology e.V.",
  germanName: "Deutsche Gesellschaft für Synthetische Biologie e.V.",
  description: root.description,
  url: BASE,
  languages: ["en", "de"],
  defaultLanguage: "en",
  timezone: root.timezone_string,
  logo: canonUrl(home$(".et-l--header img").first().attr("src")),
  favicon: canonUrl(home$('link[rel="icon"]').last().attr("href")),
  fonts: ["Poppins", "Gothic A1", "Lato", "Abel"],
  navigation: {
    main: menu("#menu-hauptmenu"),
    utility: menu("#menu-desktop-header-menu-2"),
    mobile: menu("#menu-mobile-hauptmenu"),
  },
  footer: {
    copyright: oneLine(footer.find("p:contains('Copyright')").first().text()),
    links: footer
      .find("a[href]")
      .map((_, a) => ({ label: oneLine(home$(a).text()), href: canonUrl(home$(a).attr("href")) }))
      .get()
      .filter((l, i, arr) => l.label && arr.findIndex((x) => x.href === l.href && x.label === l.label) === i),
  },
  social: [
    ...new Set(
      home$("a[href]")
        .map((_, a) => home$(a).attr("href")!)
        .get()
        .filter((h) => /(linkedin\.com|twitter\.com|x\.com|instagram\.com|facebook\.com|youtube\.com|bsky\.app|mastodon)/.test(h)),
    ),
  ],
  heroVideo: [...(rawHtml.get("/")!.matchAll(/https:\\?\/\\?\/gasb\.de[^"'\s]+?\.mp4/g))].map((m) => m[0].replaceAll("\\/", "/"))[0],
  contact: (() => {
    const c = find("/contact-us/")!;
    return { markdown: c.markdown, blocks: c.sections.flatMap((s) => s.blocks) };
  })(),
};
// socials from contact page too
for (const b of site.contact.blocks) if (b.type === "social") for (const l of b.links) if (!site.social.includes(l.href)) site.social.push(l.href);

// ---- media
const mediaOut = restMedia.map((m) => ({
  wpId: m.id,
  date: m.date,
  slug: m.slug,
  title: decode(m.title?.rendered ?? ""),
  alt: m.alt_text || undefined,
  caption: oneLine(decode((m.caption?.rendered ?? "").replace(/<[^>]+>/g, " "))) || undefined,
  mimeType: m.mime_type,
  width: m.media_details?.width,
  height: m.media_details?.height,
  filesize: m.media_details?.filesize,
  url: canonUrl(m.source_url),
  localFile: localFile.get(canonUrl(m.source_url)!),
  attachedTo: m.post || undefined,
}));

// ---- taxonomies
const taxOut = {
  categories: restCats.map((c) => ({ wpId: c.id, name: decode(c.name), slug: c.slug, count: c.count, description: c.description || undefined })),
  tags: restTags.map((c) => ({ wpId: c.id, name: decode(c.name), slug: c.slug, count: c.count })),
  eventCategories: restMecCats.map((c) => ({ wpId: c.id, name: decode(c.name), slug: c.slug, count: c.count })),
  authors: restUsers.map((u) => ({ wpId: u.id, name: u.name, slug: u.slug })),
};

// ---- redirects old → new routes (new information architecture)
const NEW_ROUTES: Record<string, string> = {
  "/": "/",
  "/home/": "/",
  "/mission-vision/": "/about/",
  "/what-is-synbio/": "/synbio/",
  "/gasb-team/": "/about/team/",
  "/advisory-board/": "/about/advisory-board/",
  "/activities-events/": "/activities/",
  "/past-conferences/": "/activities/conferences/",
  "/conference/": "/activities/conferences/",
  "/gasb6_archive/": "/activities/conferences/",
  "/gasb-meets-oekoprog/": "/activities/gasb-meets-oekoprog/",
  "/politics/": "/activities/politics/",
  "/wahlpruefsteine2021/": "/activities/politics/",
  "/sciencewatch-partys/": "/activities/",
  "/synbioworld-cafe/": "/activities/",
  "/igem/": "/activities/",
  "/startups-and-industry/": "/activities/",
  "/education/": "/news/",
  "/biobits/": "/news/",
  "/synbio-masteratlas/": "/atlas/masters/",
  "/synbio-labs/": "/atlas/labs/",
  "/lab-list/": "/atlas/labs/",
  "/news/": "/news/",
  "/synbio-jobs/": "/jobs/",
  "/job-dashboard/": "/jobs/",
  "/addjob/": "/jobs/",
  "/synbio-calendar/": "/events/",
  "/events/": "/events/",
  "/become-a-member/": "/membership/",
  "/member-portal/": "/membership/",
  "/login-page/": "/membership/",
  "/become-active/": "/membership/",
  "/shop/": "/membership/",
  "/contact-us/": "/contact/",
  "/impressum/": "/imprint/",
  "/datenschutz/": "/privacy/",
  "/dsgvo/": "/privacy/",
  "/under-construction/": "/",
  "/test-2/": "/",
};
const redirects: { from: string; to: string; status: 301 }[] = [];
const allOld = new Set<string>([...pages.map((p) => p.path), ...restPages.map((r) => pathOf(canonUrl(r.link)!))]);
for (const old of [...allOld].sort()) {
  const lang = langOf(old);
  const base = enPath(old);
  let to = NEW_ROUTES[base];
  if (!to) {
    if (/^\/events\/.+/.test(base)) to = base;
    else if (/^\/(category|tag|author)\//.test(base)) to = "/news/";
    else if (postsOut.some((p) => p.enPath === base)) to = `/news${base}`;
    else to = "/";
  }
  const final = lang === "de" ? (to === "/" ? "/de/" : `/de${to}`) : to;
  if (final !== old) redirects.push({ from: old, to: final, status: 301 });
}

// ---- write JSON
await out("json/site.json", site);
await out("json/pages.json", pagesOut);
await out("json/posts.json", postsOut);
await out("json/events.json", eventsOut);
await out("json/team.json", teamOut);
await out("json/labs.json", labsOut);
await out("json/master-programs.json", atlasOut);
await out("json/media.json", mediaOut);
await out("json/taxonomies.json", taxOut);
await out("json/redirects.json", redirects);
await out("json/conferences.json", { en: parseConferences(find("/past-conferences/")!.markdown), de: parseConferences(find("/de/past-conferences/")!.markdown) });
await out("json/archives.json", pages.filter((p) => p.kind === "archive").map((p) => ({ lang: p.lang, path: p.path, title: p.title })));

// ---- write Markdown
const fm = (o: Record<string, unknown>) =>
  "---\n" +
  Object.entries(o)
    .filter(([, v]) => v !== undefined && v !== null && !(Array.isArray(v) && !v.length))
    .map(([k, v]) => `${k}: ${JSON.stringify(v)}`)
    .join("\n") +
  "\n---\n\n";
const fname = (p: { enPath: string }) => (p.enPath.replace(/^\/|\/$/g, "").replaceAll("/", "__") || "home") + ".md";

for (const p of pagesOut) await out(`markdown/${p.lang}/pages/${fname(p)}`, fm({ title: p.title, lang: p.lang, source: BASE + p.path, wpId: p.wpId, modified: p.modified, description: p.seo.description }) + `# ${p.heading || p.title}\n\n` + p.markdown.replace(/^#\s+.+\n+/, "") + "\n");
for (const p of postsOut)
  await out(
    `markdown/${p.lang}/posts/${fname({ enPath: p.slug })}`,
    fm({ title: p.title, lang: p.lang, source: BASE + p.path, date: p.date, author: p.author, categories: p.categories, tags: p.tags, featuredImage: p.featuredImage, excerpt: p.excerpt }) + `# ${p.title}\n\n` + p.markdown.replace(/^#\s+.+\n+/, "") + "\n",
  );
for (const e of eventsOut)
  await out(
    `markdown/${e.lang}/events/${fname({ enPath: e.slug })}`,
    fm({ title: e.title, lang: e.lang, source: BASE + e.path, startDate: e.startDate, endDate: e.endDate, dateLabel: e.dateLabel, timeLabel: e.timeLabel, location: e.location, address: e.address, organizer: e.organizer, cost: e.cost, website: e.website, categories: e.categories }) + `# ${e.title}\n\n` + e.markdown + "\n",
  );

// structured datasets as markdown too
const teamMd = (lang: "en" | "de") =>
  `# GASB Team (${lang})\n\n## Steering committee\n\n` +
  teamOut[lang].steering.map((p: any) => `### ${p.name}\n\n_${p.position ?? ""}_${p.group ? ` · ${p.group}` : ""}\n\n${p.bio ?? ""}\n\n${p.links.map((l: any) => `- ${l.kind}: ${l.href}`).join("\n")}\n`).join("\n") +
  `\n## Advisory board\n\n` +
  teamOut[lang].advisory.map((p: any) => (p.name ? `### ${p.name}\n\n${p.bio ?? ""}\n` : `${p.markdown}\n`)).join("\n");
const labsMd = (lang: "en" | "de") => `# SynBio Labs in Germany (${lang})\n\n` + labsOut[lang].map((l: any) => `## ${l.pi}\n\n**${l.affiliationLine ?? ""}**\n\n${l.description ?? ""}\n\n${l.links.map((x: any) => `- ${x.kind}: ${x.href}`).join("\n")}\n`).join("\n");
const atlasMd = (lang: "en" | "de") =>
  `# SynBio Master Atlas (${lang})\n\n${atlasOut[lang].intro ?? ""}\n\n` +
  atlasOut[lang].programs.map((p: any) => `## ${p.heading}\n\n${p.texts.join("\n\n")}\n\n` + p.slides.map((s: any) => `### ${s.title ?? ""}\n\n${s.rows.map((r: any) => `- **${r.key}:** ${r.value.replace(/\n/g, "; ")}`).join("\n")}\n`).join("\n")).join("\n");
for (const lang of ["en", "de"] as const) {
  await out(`markdown/${lang}/datasets/team.md`, teamMd(lang));
  await out(`markdown/${lang}/datasets/labs.md`, labsMd(lang));
  await out(`markdown/${lang}/datasets/master-atlas.md`, atlasMd(lang));
}

// ---- index
const crawlMeta = await readJson<any>("_crawl.json").catch(() => ({}));
const ext = await readJson<any[]>("external-links.json").catch(() => []);
const index = `# gasb.de — crawl inventory

Crawled ${crawlMeta.finished ?? ""} from ${BASE} (WordPress + Divi + TranslatePress, Modern Events Calendar, Interactive Geo Maps, WP Job Manager).

| Dataset | Count | File |
|---|---:|---|
| Pages (en/de) | ${pagesOut.filter((p) => p.lang === "en").length} / ${pagesOut.filter((p) => p.lang === "de").length} | json/pages.json |
| News posts (en/de) | ${postsOut.filter((p) => p.lang === "en").length} / ${postsOut.filter((p) => p.lang === "de").length} | json/posts.json |
| Events (en/de) | ${eventsOut.filter((p) => p.lang === "en").length} / ${eventsOut.filter((p) => p.lang === "de").length} | json/events.json |
| Steering team / advisory board | ${teamOut.en.steering.length} / ${teamOut.en.advisory.length} | json/team.json |
| Labs | ${labsOut.en.length} | json/labs.json |
| Master programs / map markers | ${atlasOut.en.programs.length} / ${atlasOut.en.markers.length} | json/master-programs.json |
| Media library items | ${mediaOut.length} | json/media.json |
| Categories / tags | ${taxOut.categories.length} / ${taxOut.tags.length} | json/taxonomies.json |
| Redirects (old → new IA) | ${redirects.length} | json/redirects.json |
| External links | ${ext.length} | raw/external-links.json |

## Main navigation (old site)

${site.navigation.main.map((i: any) => `- ${i.label} → ${i.href}${i.children ? "\n" + i.children.map((c: any) => `  - ${c.label} → ${c.href}`).join("\n") : ""}`).join("\n")}

## Pages

${pagesOut
  .filter((p) => p.lang === "en")
  .map((p) => `- [${p.title}](markdown/en/pages/${fname(p)}) — \`${p.path}\` · ${p.sections.reduce((n, s) => n + s.blocks.length, 0)} blocks · modified ${p.modified?.slice(0, 10) ?? "?"}`)
  .join("\n")}

## News

${postsOut
  .filter((p) => p.lang === "en")
  .map((p) => `- ${p.date?.slice(0, 10)} — [${p.title}](markdown/en/posts/${fname({ enPath: p.slug })}) (${p.categories.join(", ")})`)
  .join("\n")}

## Events

${eventsOut
  .filter((p) => p.lang === "en")
  .map((e) => `- ${e.startDate ?? "?"} — [${e.title}](markdown/en/events/${fname({ enPath: e.slug })})${e.location ? ` · ${e.location}` : ""}`)
  .join("\n")}
`;
await out("INDEX.md", index);
console.log(`[transform] pages ${pagesOut.length}, posts ${postsOut.length}, events ${eventsOut.length}, team ${teamOut.en.steering.length}+${teamOut.en.advisory.length}, labs ${labsOut.en.length}, programs ${atlasOut.en.programs.length}, media ${mediaOut.length}, redirects ${redirects.length}`);
