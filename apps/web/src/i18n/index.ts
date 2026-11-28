import type { L, Locale } from "@gasb/content/types";
import { ui, type UiKey } from "./ui";

export type { Locale };
export const locales: Locale[] = ["en", "de"];
export const defaultLocale: Locale = "en";
export const htmlLang: Record<Locale, string> = { en: "en", de: "de" };
export const ogLocale: Record<Locale, string> = { en: "en_US", de: "de_DE" };

/** getStaticPaths helper for `[...lang]` routes: EN at the root, DE under /de/. */
export function langPaths() {
  return locales.map((locale) => ({ params: { lang: locale === defaultLocale ? undefined : locale }, props: { locale } }));
}

export function localeFromParam(lang: string | undefined): Locale {
  return lang === "de" ? "de" : "en";
}

/** Prefix a site path for a locale. Keeps external URLs, mailto:, anchors and files untouched. */
export function localePath(locale: Locale, path: string): string {
  if (!path.startsWith("/") || path.startsWith("//") || /^\/(media|files|_astro|favicon)/.test(path)) return path;
  const clean = stripLocale(path);
  if (locale === defaultLocale) return clean;
  return clean === "/" ? "/de/" : `/de${clean}`;
}

export function stripLocale(path: string): string {
  const p = path.replace(/^\/de(?=\/|$)/, "");
  return p === "" ? "/" : p;
}

/** Pick the localised value (falls back to English). */
export function loc<T>(value: L<T> | undefined | null, locale: Locale): T {
  if (!value) return "" as T;
  const v = value[locale];
  if (v === undefined || v === null || (typeof v === "string" && v.trim() === "")) return value.en;
  return v;
}

export function t(locale: Locale, key: UiKey, vars?: Record<string, string | number>): string {
  let s: string = ui[locale][key] ?? ui.en[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}

export function useT(locale: Locale) {
  return (key: UiKey, vars?: Record<string, string | number>) => t(locale, key, vars);
}

const dateLocale: Record<Locale, string> = { en: "en-GB", de: "de-DE" };

export function formatDate(iso: string | undefined, locale: Locale, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" }) {
  if (!iso) return "";
  const d = new Date(iso.length === 10 ? `${iso}T12:00:00Z` : iso);
  return new Intl.DateTimeFormat(dateLocale[locale], { timeZone: "Europe/Berlin", ...opts }).format(d);
}

/** "18–20 September 2023" / "18.–20. September 2023" */
export function formatRange(start: string | undefined, end: string | undefined, locale: Locale) {
  if (!start) return "";
  if (!end || end === start) return formatDate(start, locale);
  const s = new Date(`${start}T12:00:00Z`);
  const e = new Date(`${end}T12:00:00Z`);
  const fmt = new Intl.DateTimeFormat(dateLocale[locale], { timeZone: "Europe/Berlin", day: "numeric", month: "long", year: "numeric" });
  // Intl formatRange handles both languages' conventions
  return (fmt as any).formatRange ? (fmt as any).formatRange(s, e) : `${formatDate(start, locale)} – ${formatDate(end, locale)}`;
}

export { ui };
export type { UiKey };
