/**
 * Content access for the website.
 *
 * At build time pages call `getContent()`. If `CMS_URL` is set, content comes from the
 * Payload CMS (see ./cms.ts); otherwise, or if the CMS is unreachable, the committed
 * snapshot in packages/content/data is used. Both produce the same `Snapshot` shape, so
 * components never care where content came from.
 */
import type { Snapshot, Locale, Event, Post } from "@gasb/content/types";
import settings from "@gasb/content/data/settings.json";
import home from "@gasb/content/data/home.json";
import membership from "@gasb/content/data/membership.json";
import categories from "@gasb/content/data/categories.json";
import posts from "@gasb/content/data/posts.json";
import events from "@gasb/content/data/events.json";
import conferences from "@gasb/content/data/conferences.json";
import people from "@gasb/content/data/people.json";
import labs from "@gasb/content/data/labs.json";
import programs from "@gasb/content/data/programs.json";
import partners from "@gasb/content/data/partners.json";
import jobs from "@gasb/content/data/jobs.json";
import pages from "@gasb/content/data/pages.json";
import redirects from "@gasb/content/data/redirects.json";
import guide from "@gasb/content/data/guide.json";
import { loadFromCms } from "./cms";

const snapshot = {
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
  jobs,
  pages,
  redirects,
  guide,
} as unknown as Snapshot;

let cache: Promise<Snapshot> | undefined;

export function getContent(): Promise<Snapshot> {
  cache ??= load();
  return cache;
}

async function load(): Promise<Snapshot> {
  const url = import.meta.env.CMS_URL ?? process.env.CMS_URL;
  if (url) {
    try {
      const fromCms = await loadFromCms(url, snapshot);
      console.info(`[content] loaded from CMS at ${url}`);
      return fromCms;
    } catch (err) {
      if ((import.meta.env.CMS_REQUIRED ?? process.env.CMS_REQUIRED) === "true") throw err;
      console.warn(`[content] CMS at ${url} not reachable (${(err as Error).message}); using the committed snapshot`);
    }
  }
  return snapshot;
}

// ------------------------------------------------------------------ helpers used across pages

export const today = () => new Date().toISOString().slice(0, 10);

export function isUpcoming(e: Event, now = today()) {
  return (e.end ?? e.start ?? "0000") >= now;
}

export function sortEvents(list: Event[]) {
  const now = today();
  const upcoming = list.filter((e) => isUpcoming(e, now)).sort((a, b) => (a.start ?? "").localeCompare(b.start ?? ""));
  const past = list.filter((e) => !isUpcoming(e, now)).sort((a, b) => (b.start ?? "").localeCompare(a.start ?? ""));
  return { upcoming, past };
}

export function sortPosts(list: Post[]) {
  return [...list].sort((a, b) => b.date.localeCompare(a.date));
}

export function readingMinutes(text: string) {
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}

export function pageBySlug(c: Snapshot, slug: string) {
  const p = c.pages.find((x) => x.slug === slug);
  if (!p) throw new Error(`Page "${slug}" missing from content`);
  return p;
}

export type { Locale };
