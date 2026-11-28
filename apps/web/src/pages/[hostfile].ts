import type { APIRoute } from "astro";
import { getContent } from "@/lib/content";

/** Netlify / Cloudflare Pages redirect file (dist/_redirects) for the old gasb.de URLs. */
export const getStaticPaths = () => [{ params: { hostfile: "_redirects" } }];
export const GET: APIRoute = async () => {
  const { redirects } = await getContent();
  const lines = redirects.filter((r) => r.from !== r.to).map((r) => `${r.from} ${r.to} 301`);
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
