import type { CollectionConfig } from "payload";
import { isEditor, publishedOrStaff } from "../access";
import { slugField, legacyUrlField } from "../fields";
import { pageBlocks } from "../blocks";
import { deployAfterChange, deployAfterDelete } from "../hooks/deploy";
import { previewUrl } from "../lib/preview";
import { applyTemplate, templateField } from "./pageTemplates";

/** top-level website sections a new page must not shadow */
const RESERVED = ["de", "news", "events", "atlas", "synbio", "jobs", "contact", "membership", "media", "files", "admin", "api"];

const PATHS: Record<string, string> = { about: "/about/", activities: "/activities/", politics: "/activities/politics/", imprint: "/imprint/", privacy: "/privacy/" };

export const Pages: CollectionConfig = {
  slug: "pages",
  labels: { singular: { en: "Page", de: "Seite" }, plural: { en: "Pages", de: "Seiten" } },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "_status", "updatedAt"],
    group: { en: "Content", de: "Inhalte" },
    description: {
      en: "Pages built from blocks. New pages appear at /slug/ on the website; pick a template to start with example blocks. The slugs about, activities, politics, imprint and privacy are used by fixed pages.",
      de: "Seiten aus Blöcken. Neue Seiten erscheinen unter /slug/ auf der Website; mit einer Vorlage startest du mit Beispiel-Blöcken. Die Slugs about, activities, politics, imprint und privacy gehören zu festen Seiten.",
    },
    preview: (doc, { locale }) => previewUrl(PATHS[String(doc.slug)] ?? `/${doc.slug}/`, locale),
  },
  versions: { drafts: true, maxPerDoc: 30 },
  access: { read: publishedOrStaff, create: isEditor, update: isEditor, delete: isEditor },
  hooks: { beforeChange: [applyTemplate], afterChange: [deployAfterChange], afterDelete: [deployAfterDelete] },
  fields: [
    { name: "title", type: "text", localized: true, required: true },
    { name: "intro", type: "textarea", localized: true },
    { name: "blocks", type: "blocks", blocks: pageBlocks },
    {
      ...slugField(),
      validate: (v: unknown) =>
        !v ? "Required" : typeof v === "string" && RESERVED.includes(v) ? `“${v}” is already a section of the website. Please choose another slug.` : true,
    },
    templateField,
    { name: "seoDescription", type: "textarea", localized: true, admin: { position: "sidebar" } },
    {
      name: "noindex",
      type: "checkbox",
      label: { en: "Hide from search engines", de: "Vor Suchmaschinen verbergen" },
      admin: { position: "sidebar", description: { en: "Also leaves the page out of the sitemap.", de: "Die Seite fehlt dann auch in der Sitemap." } },
    },
    legacyUrlField,
  ],
};
