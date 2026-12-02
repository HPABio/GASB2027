/**
 * Smoke test for page templates: creates a page from each template, checks its blocks,
 * tests the reserved-slug check, and deletes the test pages again.
 * Run: DATABASE_URI=file:/path/to/copy.db bunx payload run src/seed/check-templates.ts
 */
import { getPayload } from "payload";
import config from "@payload-config";
import { templateIds } from "../collections/pageTemplates";

const payload = await getPayload({ config });
let failed = false;
for (const id of templateIds) {
  const doc: any = await payload.create({ collection: "pages", data: { title: `Template test ${id}`, slug: `template-test-${id}`, template: id, _status: "draft" } as any, draft: true, depth: 0 });
  const types = (doc.blocks ?? []).map((b: any) => b.blockType);
  console.log(`[templates] ${id}: ${types.join(", ")}`);
  if (!types.length) failed = true;
  await payload.delete({ collection: "pages", id: doc.id });
}
try {
  await payload.create({ collection: "pages", data: { title: "News", slug: "news" } as any, depth: 0 });
  console.log("[templates] reserved slug was NOT rejected");
  failed = true;
} catch (e: any) {
  console.log(`[templates] reserved slug rejected: ${e?.data?.errors?.[0]?.message ?? e.message}`);
}
process.exit(failed ? 1 : 0);
