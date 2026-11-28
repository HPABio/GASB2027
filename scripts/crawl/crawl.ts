/**
 * GASB site crawler — step 1: raw acquisition.
 *
 * Pulls everything publicly reachable from https://gasb.de:
 *   1. Every public WordPress REST collection (pages, posts, events, media, taxonomies, …)
 *   2. All XML sitemaps
 *   3. Rendered HTML of every sitemap URL + every internal link discovered (BFS)
 *   4. Every referenced upload (images, PDFs, video) under /wp-content/uploads
 *
 * Usage:  bun run scripts/crawl/crawl.ts [outDir=data/crawl/raw] [--no-media]
 *
 * The output is raw, untrusted data. `transform.ts` turns it into clean JSON + Markdown.
 */
import { mkdir, writeFile, exists } from "node:fs/promises";
import { dirname, join } from "node:path";
import * as cheerio from "cheerio";

const BASE = "https://gasb.de";
const HOSTS = new Set(["gasb.de", "www.gasb.de"]);
const OUT = process.argv.slice(2).find((a) => !a.startsWith("--")) ?? "data/crawl/raw";
const WITH_MEDIA = !process.argv.includes("--no-media");
const MAX_PAGES = 600;
const MAX_MEDIA_BYTES = 60 * 1024 * 1024;
const CONCURRENCY = 4;
const UA = "GASB2027-site-migration-crawler/1.0 (+content migration)";

const REST_TYPES = [
  "pages",
  "posts",
  "mec-events",
  "media",
  "categories",
  "tags",
  "users",
  "mec_category",
  "igmap",
  "navigation",
  "job-listings",
  "job-categories",
  "job-types",
  "project",
  "project_category",
  "project_tag",
  "product",
  "product_cat",
  "comments",
  "types",
  "taxonomies",
];

const SKIP_PATH = [
  /^\/wp-admin/,
  /^\/wp-login/,
  /^\/wp-json/,
  /^\/xmlrpc/,
  /\/feed\/?$/,
  /^\/cart/,
  /^\/checkout/,
  /^\/my-account/,
  /^\/wp-content\//,
  /^\/wp-includes\//,
  /\/comment-page-/,
  /\/embed\/?$/,
];

const log = (...a: unknown[]) => console.log(`[crawl]`, ...a);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function save(path: string, data: string | Uint8Array) {
  const full = join(OUT, path);
  await mkdir(dirname(full), { recursive: true });
  await writeFile(full, data);
}

async function get(url: string, tries = 3): Promise<Response> {
  let last: unknown;
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { headers: { "user-agent": UA }, redirect: "follow" });
      if (res.status === 429 || res.status >= 500) throw new Error(`HTTP ${res.status}`);
      return res;
    } catch (e) {
      last = e;
      await sleep(800 * (i + 1));
    }
  }
  throw last;
}

/** Run async jobs with bounded concurrency. */
async function pool<T>(items: T[], n: number, fn: (item: T, i: number) => Promise<void>) {
  let idx = 0;
  await Promise.all(
    Array.from({ length: n }, async () => {
      while (idx < items.length) {
        const i = idx++;
        await fn(items[i]!, i);
      }
    }),
  );
}

// ---------------------------------------------------------------- 1. REST API
async function dumpRest() {
  const summary: Record<string, number | string> = {};
  const root = await (await get(`${BASE}/wp-json/`)).json();
  await save("api/_root.json", JSON.stringify({ name: root.name, description: root.description, url: root.url, home: root.home, gmt_offset: root.gmt_offset, timezone_string: root.timezone_string, site_logo: root.site_logo, site_icon: root.site_icon, site_icon_url: root.site_icon_url, namespaces: root.namespaces }, null, 2));

  for (const type of REST_TYPES) {
    const all: unknown[] = [];
    let page = 1;
    let totalPages = 1;
    try {
      do {
        const sep = type === "types" || type === "taxonomies" ? "?" : `?per_page=100&page=${page}&`;
        const res = await get(`${BASE}/wp-json/wp/v2/${type}${sep}`);
        if (!res.ok) {
          summary[type] = `HTTP ${res.status}`;
          break;
        }
        totalPages = Number(res.headers.get("x-wp-totalpages") ?? 1);
        const body = await res.json();
        if (Array.isArray(body)) all.push(...body);
        else all.push(body);
        page++;
      } while (page <= totalPages);
    } catch (e) {
      summary[type] = `error: ${(e as Error).message}`;
    }
    if (typeof summary[type] !== "string") summary[type] = all.length;
    await save(`api/${type}.json`, JSON.stringify(all, null, 2));
    log(`rest ${type}: ${summary[type]}`);
  }

  // Modern Events Calendar exposes its own endpoint, too
  for (const extra of ["mec/v1/events", "contact-form-7/v1/contact-forms"]) {
    try {
      const res = await get(`${BASE}/wp-json/${extra}`);
      await save(`api/${extra.replaceAll("/", "_")}.json`, await res.text());
      summary[extra] = res.status;
    } catch (e) {
      summary[extra] = `error: ${(e as Error).message}`;
    }
  }
  return summary;
}

// ---------------------------------------------------------------- 2. Sitemaps
async function dumpSitemaps(): Promise<{ loc: string; lastmod?: string; sitemap: string }[]> {
  const urls: { loc: string; lastmod?: string; sitemap: string }[] = [];
  const index = await (await get(`${BASE}/sitemap_index.xml`)).text();
  await save("sitemaps/sitemap_index.xml", index);
  const $i = cheerio.load(index, { xml: true });
  const maps = $i("sitemap > loc").map((_, el) => $i(el).text().trim()).get();
  for (const map of maps) {
    const xml = await (await get(map)).text();
    const name = new URL(map).pathname.replace(/^\//, "");
    await save(`sitemaps/${name}`, xml);
    const $ = cheerio.load(xml, { xml: true });
    $("url").each((_, el) => {
      urls.push({ loc: $(el).find("loc").first().text().trim(), lastmod: $(el).find("lastmod").first().text().trim() || undefined, sitemap: name });
    });
  }
  log(`sitemaps: ${maps.length} maps, ${urls.length} urls`);
  return urls;
}

// ---------------------------------------------------------------- 3. HTML BFS
function normalize(href: string, from: string): string | null {
  try {
    const u = new URL(href, from);
    if (!HOSTS.has(u.hostname)) return null;
    if (!/^https?:$/.test(u.protocol)) return null;
    u.hostname = "gasb.de";
    u.protocol = "https:";
    u.hash = "";
    // Keep MEC's occurrence query out; drop all other query strings
    u.search = "";
    if (SKIP_PATH.some((r) => r.test(u.pathname))) return null;
    if (/\.(jpe?g|png|gif|webp|svg|pdf|mp4|mov|zip|docx?|xlsx?|pptx?|ics|css|js|xml|txt|ico)$/i.test(u.pathname)) return null;
    if (!u.pathname.endsWith("/")) u.pathname += "/";
    return u.toString();
  } catch {
    return null;
  }
}

function slugForUrl(url: string) {
  const p = new URL(url).pathname.replace(/^\/|\/$/g, "");
  return p === "" ? "_home" : p.replaceAll("/", "__");
}

const uploadRefs = new Set<string>();
const externalLinks = new Map<string, Set<string>>();

function collectUploads(text: string) {
  const re = /https?:(?:\\?\/){2}(?:www\.)?gasb\.de(?:\\?\/)wp-content(?:\\?\/)uploads(?:\\?\/)[^\s"'<>)\]\\&;,]+/g;
  for (const m of text.matchAll(re)) {
    const clean = m[0].replaceAll("\\/", "/").replace(/^http:/, "https:").replace("www.gasb.de", "gasb.de");
    uploadRefs.add(clean);
  }
}

async function crawlHtml(seeds: string[]) {
  const seen = new Set<string>();
  const queue: string[] = [];
  const pages: { url: string; finalUrl: string; status: number; title: string; file: string; discoveredFrom?: string }[] = [];
  const enqueue = (u: string | null, from?: string) => {
    if (!u || seen.has(u) || seen.size >= MAX_PAGES) return;
    seen.add(u);
    queue.push(u);
    if (from) discovered.set(u, from);
  };
  const discovered = new Map<string, string>();
  for (const s of seeds) enqueue(normalize(s, BASE));

  while (queue.length) {
    const batch = queue.splice(0, CONCURRENCY);
    await Promise.all(
      batch.map(async (url) => {
        try {
          const res = await get(url);
          const html = await res.text();
          const file = `html/${slugForUrl(url)}.html`;
          await save(file, html);
          collectUploads(html);
          const $ = cheerio.load(html);
          const title = $("title").first().text().trim();
          pages.push({ url, finalUrl: res.url, status: res.status, title, file, discoveredFrom: discovered.get(url) });
          $("a[href]").each((_, a) => {
            const href = $(a).attr("href")!;
            const n = normalize(href, url);
            if (n) enqueue(n, url);
            else if (/^https?:\/\//.test(href) && !HOSTS.has(new URL(href).hostname)) {
              const set = externalLinks.get(href) ?? new Set();
              set.add(url);
              externalLinks.set(href, set);
            }
          });
          log(`html ${res.status} ${url}`);
        } catch (e) {
          pages.push({ url, finalUrl: url, status: 0, title: `ERROR ${(e as Error).message}`, file: "" });
        }
      }),
    );
    await sleep(150);
  }
  return pages;
}

// ---------------------------------------------------------------- 4. Media
async function downloadMedia(mediaJson: any[]) {
  for (const m of mediaJson) {
    if (m.source_url) uploadRefs.add(String(m.source_url).replace("www.gasb.de", "gasb.de"));
  }
  const urls = [...uploadRefs]
    .map((u) => u.split("?")[0]!)
    .filter((u) => /\.[a-z0-9]{2,5}$/i.test(u))
    .filter((u, i, a) => a.indexOf(u) === i)
    .sort();
  const manifest: { url: string; file?: string; bytes?: number; contentType?: string; status: string }[] = [];
  await pool(urls, CONCURRENCY, async (url) => {
    const rel = decodeURIComponent(new URL(url).pathname.replace(/^\/wp-content\/uploads\//, ""));
    const file = `media/${rel}`;
    if (await exists(join(OUT, file))) {
      manifest.push({ url, file, status: "cached" });
      return;
    }
    try {
      const head = await fetch(url, { method: "HEAD", headers: { "user-agent": UA } });
      const len = Number(head.headers.get("content-length") ?? 0);
      if (!head.ok) {
        manifest.push({ url, status: `HTTP ${head.status}` });
        return;
      }
      if (len > MAX_MEDIA_BYTES) {
        manifest.push({ url, bytes: len, status: "skipped-too-large" });
        return;
      }
      const res = await get(url);
      const buf = new Uint8Array(await res.arrayBuffer());
      await save(file, buf);
      manifest.push({ url, file, bytes: buf.byteLength, contentType: res.headers.get("content-type") ?? undefined, status: "ok" });
    } catch (e) {
      manifest.push({ url, status: `error: ${(e as Error).message}` });
    }
  });
  manifest.sort((a, b) => a.url.localeCompare(b.url));
  log(`media: ${manifest.filter((m) => m.status === "ok" || m.status === "cached").length}/${manifest.length} downloaded`);
  return manifest;
}

// ---------------------------------------------------------------- main
const started = new Date().toISOString();
const rest = await dumpRest();
const sitemapUrls = await dumpSitemaps();
await save("sitemaps/urls.json", JSON.stringify(sitemapUrls, null, 2));

// Seeds: sitemap URLs + every REST link (pages that are not in the sitemap, e.g. noindex ones)
const restLinks: string[] = [];
for (const t of ["pages", "posts", "mec-events", "igmap"]) {
  const arr = (await Bun.file(join(OUT, `api/${t}.json`)).json()) as any[];
  for (const it of arr) if (it?.link) restLinks.push(it.link);
  for (const it of arr) collectUploads(JSON.stringify(it));
}
const pages = await crawlHtml([BASE + "/", ...sitemapUrls.map((u) => u.loc), ...restLinks]);
await save("html/_pages.json", JSON.stringify(pages.sort((a, b) => a.url.localeCompare(b.url)), null, 2));
await save(
  "external-links.json",
  JSON.stringify(
    [...externalLinks.entries()].map(([href, from]) => ({ href, from: [...from].sort() })).sort((a, b) => a.href.localeCompare(b.href)),
    null,
    2,
  ),
);

let media: unknown[] = [];
if (WITH_MEDIA) {
  const mediaJson = (await Bun.file(join(OUT, "api/media.json")).json()) as any[];
  media = await downloadMedia(mediaJson);
  await save("media/_manifest.json", JSON.stringify(media, null, 2));
}

await save(
  "_crawl.json",
  JSON.stringify({ source: BASE, started, finished: new Date().toISOString(), rest, sitemapUrls: sitemapUrls.length, htmlPages: pages.length, uploads: media.length, externalLinks: externalLinks.size }, null, 2),
);
log("done");
