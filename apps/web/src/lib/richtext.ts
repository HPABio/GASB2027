/**
 * Render rich text from either source to HTML:
 *  - Markdown strings (committed snapshot / migrated content)
 *  - Lexical JSON (Payload CMS richText fields)
 */
import { marked } from "marked";
import { localePath, type Locale } from "@/i18n";

marked.setOptions({ gfm: true, breaks: false });

const esc = (v: unknown) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

type LexNode = { type: string; children?: LexNode[]; [k: string]: any };

function linkAttrs(url: string, locale: Locale, newTab?: boolean) {
  const external = /^https?:\/\//.test(url) && !/^https?:\/\/(www\.)?gasb\.de/.test(url);
  const href = url.startsWith("/") ? localePath(locale, url) : url;
  return `href="${esc(href)}"${external || newTab ? ' target="_blank" rel="noopener"' : ""}`;
}

function textNode(n: LexNode) {
  let s = esc(n.text ?? "");
  const f = n.format ?? 0;
  if (f & 16) s = `<code>${s}</code>`;
  if (f & 1) s = `<strong>${s}</strong>`;
  if (f & 2) s = `<em>${s}</em>`;
  if (f & 4) s = `<s>${s}</s>`;
  if (f & 8) s = `<u>${s}</u>`;
  if (f & 32) s = `<sub>${s}</sub>`;
  if (f & 64) s = `<sup>${s}</sup>`;
  return s;
}

function lexical(nodes: LexNode[] | undefined, locale: Locale, cmsUrl = ""): string {
  if (!nodes) return "";
  return nodes
    .map((n) => {
      const inner = () => lexical(n.children, locale, cmsUrl);
      switch (n.type) {
        case "text":
          return textNode(n);
        case "linebreak":
          return "<br>";
        case "tab":
          return " ";
        case "paragraph":
          return `<p>${inner()}</p>`;
        case "heading":
          return `<${n.tag}>${inner()}</${n.tag}>`;
        case "quote":
          return `<blockquote>${inner()}</blockquote>`;
        case "list":
          return n.listType === "number" ? `<ol>${inner()}</ol>` : `<ul>${inner()}</ul>`;
        case "listitem":
          return `<li>${inner()}</li>`;
        case "link":
        case "autolink": {
          const url = n.fields?.url ?? n.url ?? (n.fields?.doc?.value?.slug ? `/${n.fields.doc.value.slug}/` : "#");
          return `<a ${linkAttrs(url, locale, n.fields?.newTab)}>${inner()}</a>`;
        }
        case "horizontalrule":
          return "<hr>";
        case "upload": {
          const v = n.value ?? {};
          const pickL = (x: any) => (x && typeof x === "object" ? (x[locale] ?? x.en ?? "") : (x ?? ""));
          v.alt = pickL(v.alt);
          v.caption = pickL(v.caption);
          const src = v.url?.startsWith("http") ? v.url : `${cmsUrl}${v.url ?? ""}`;
          return `<figure><img src="${esc(src)}" alt="${esc(v.alt ?? "")}" width="${v.width ?? ""}" height="${v.height ?? ""}" loading="lazy" decoding="async">${v.caption ? `<figcaption>${esc(v.caption)}</figcaption>` : ""}</figure>`;
        }
        default:
          return inner();
      }
    })
    .join("");
}

export function richTextToHtml(value: unknown, locale: Locale, cmsUrl = ""): string {
  if (!value) return "";
  if (typeof value === "string") {
    const html = marked.parse(value, { async: false }) as string;
    return html
      .replace(/<img /g, '<img loading="lazy" decoding="async" ')
      .replace(/<a href="(https?:\/\/(?!(www\.)?gasb\.de)[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener"')
      .replace(/<a href="(\/[^"]*)"/g, (_, href) => `<a href="${localePath(locale, href)}"`)
      .replace(/<table>/g, '<div class="overflow-x-auto"><table>')
      .replace(/<\/table>/g, "</table></div>");
  }
  const root = (value as any).root ?? value;
  return lexical(root.children, locale, cmsUrl);
}

/** Plain text (for excerpts / meta descriptions). */
export function richTextToPlain(value: unknown): string {
  if (!value) return "";
  if (typeof value === "string")
    return value
      .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/[#*_>`|-]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  const walk = (n: LexNode): string => (n.type === "text" ? n.text : (n.children ?? []).map(walk).join(n.type === "paragraph" ? " " : ""));
  return walk((value as any).root ?? value).replace(/\s+/g, " ").trim();
}
