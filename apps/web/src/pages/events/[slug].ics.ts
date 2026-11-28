import type { APIRoute } from "astro";
import { getContent } from "@/lib/content";

export async function getStaticPaths() {
  const c = await getContent();
  return c.events.filter((e) => e.start).map((event) => ({ params: { slug: event.slug }, props: { event } }));
}

const ymd = (d: string) => d.replaceAll("-", "");
const nextDay = (d: string) => new Date(new Date(`${d}T12:00:00Z`).getTime() + 86400000).toISOString().slice(0, 10);
const esc = (s: string) => s.replace(/[\\,;]/g, (m) => `\\${m}`).replace(/\n/g, "\\n");

export const GET: APIRoute = ({ props, site }) => {
  const e = (props as any).event;
  const where = [e.venue, e.city, e.country].filter(Boolean).join(", ");
  const body = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//GASB//Events//EN",
    "BEGIN:VEVENT",
    `UID:${e.slug}@gasb.de`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
    `DTSTART;VALUE=DATE:${ymd(e.start)}`,
    `DTEND;VALUE=DATE:${ymd(nextDay(e.end ?? e.start))}`,
    `SUMMARY:${esc(e.title.en)}`,
    where ? `LOCATION:${esc(where)}` : "",
    `URL:${new URL(`/events/${e.slug}/`, site ?? "https://gasb.de").href}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].filter(Boolean);
  return new Response(body.join("\r\n"), { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
};
