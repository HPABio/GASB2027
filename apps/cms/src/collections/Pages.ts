import type { CollectionConfig } from "payload";
import { isEditor, publishedOrStaff } from "../access";
import { slugField, legacyUrlField } from "../fields";
import { pageBlocks } from "../blocks";
import { deployAfterChange, deployAfterDelete } from "../hooks/deploy";
import { previewUrl } from "../lib/preview";

const PATHS: Record<string, string> = { about: "/about/", activities: "/activities/", politics: "/activities/politics/", imprint: "/imprint/", privacy: "/privacy/" };

export const Pages: CollectionConfig = {
  slug: "pages",
  labels: { singular: { en: "Page", de: "Seite" }, plural: { en: "Pages", de: "Seiten" } },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "_status", "updatedAt"],
    group: { en: "Content", de: "Inhalte" },
    description: {
      en: "Text pages built from blocks. The slugs about, activities, politics, imprint and privacy are used by the website.",
      de: "Textseiten aus Blöcken. Die Slugs about, activities, politics, imprint und privacy werden von der Website verwendet.",
    },
    preview: (doc, { locale }) => previewUrl(PATHS[String(doc.slug)] ?? `/${doc.slug}/`, locale),
  },
  versions: { drafts: true, maxPerDoc: 30 },
  access: { read: publishedOrStaff, create: isEditor, update: isEditor, delete: isEditor },
  hooks: { afterChange: [deployAfterChange], afterDelete: [deployAfterDelete] },
  fields: [
    { name: "title", type: "text", localized: true, required: true },
    { name: "intro", type: "textarea", localized: true },
    { name: "blocks", type: "blocks", blocks: pageBlocks },
    slugField(),
    { name: "seoDescription", type: "textarea", localized: true, admin: { position: "sidebar" } },
    legacyUrlField,
  ],
};
