import type { CollectionConfig } from "payload";
import { isStaff, publishedOrStaff } from "../access";
import { slugField, legacyUrlField } from "../fields";
import { deployAfterChange, deployAfterDelete } from "../hooks/deploy";
import { previewUrl } from "../lib/preview";

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: { en: "News article", de: "Artikel" }, plural: { en: "News", de: "Neuigkeiten" } },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "date", "categories", "_status"],
    group: { en: "News", de: "Neuigkeiten" },
    preview: (doc, { locale }) => previewUrl(`/news/${doc.slug}/`, locale),
  },
  versions: { drafts: { autosave: { interval: 2000 } }, maxPerDoc: 30 },
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isStaff },
  hooks: { afterChange: [deployAfterChange], afterDelete: [deployAfterDelete] },
  defaultSort: "-date",
  fields: [
    { name: "title", type: "text", localized: true, required: true },
    {
      type: "row",
      fields: [
        { name: "date", type: "date", required: true, defaultValue: () => new Date().toISOString(), admin: { width: "50%", date: { pickerAppearance: "dayOnly" } } },
        { name: "author", type: "text", admin: { width: "50%", description: "Leave empty to publish as “GASB”." } },
      ],
    },
    { name: "image", type: "upload", relationTo: "media" },
    { name: "excerpt", type: "textarea", localized: true, admin: { description: "One or two sentences for cards and search results." } },
    { name: "body", type: "richText", localized: true },
    slugField(),
    { name: "categories", type: "relationship", relationTo: "categories", hasMany: true, admin: { position: "sidebar" } },
    { name: "tags", type: "text", hasMany: true, admin: { position: "sidebar" } },
    { name: "updated", type: "date", admin: { position: "sidebar", readOnly: true, hidden: true } },
    legacyUrlField,
  ],
};
