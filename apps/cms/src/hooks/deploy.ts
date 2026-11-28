import type { CollectionAfterChangeHook, GlobalAfterChangeHook, CollectionAfterDeleteHook } from "payload";

/**
 * The website is statically generated. When content changes we ping a deploy hook
 * (Vercel/Netlify/Cloudflare "build hook" URL in DEPLOY_HOOK_URL) so the site rebuilds.
 * Calls are debounced so a batch of edits triggers a single build.
 */
let timer: ReturnType<typeof setTimeout> | undefined;
const DEBOUNCE_MS = Number(process.env.DEPLOY_DEBOUNCE_MS ?? 30_000);

export function scheduleDeploy(reason: string) {
  const url = process.env.DEPLOY_HOOK_URL;
  if (!url) return;
  clearTimeout(timer);
  timer = setTimeout(async () => {
    try {
      const res = await fetch(url, { method: "POST" });
      console.info(`[deploy] triggered (${reason}) → ${res.status}`);
    } catch (err) {
      console.error(`[deploy] hook failed: ${(err as Error).message}`);
    }
  }, DEBOUNCE_MS);
}

export const deployAfterChange: CollectionAfterChangeHook = ({ doc, collection, req }) => {
  if (req.context?.disableDeploy) return doc;
  if (!("_status" in doc) || doc._status === "published") scheduleDeploy(`${collection.slug} ${doc.slug ?? doc.id}`);
  return doc;
};
export const deployAfterDelete: CollectionAfterDeleteHook = ({ doc, collection, req }) => {
  if (!req.context?.disableDeploy) scheduleDeploy(`${collection.slug} deleted`);
  return doc;
};
export const deployAfterGlobal: GlobalAfterChangeHook = ({ doc, global, req }) => {
  if (!req.context?.disableDeploy) scheduleDeploy(`global ${global.slug}`);
  return doc;
};
