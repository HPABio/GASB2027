import type { CollectionConfig } from "payload";
import { anyone, isEditor } from "../access";
import { slugField } from "../fields";
import { deployAfterChange, deployAfterDelete } from "../hooks/deploy";

export const Conferences: CollectionConfig = {
  slug: "conferences",
  labels: { singular: { en: "Conference edition", de: "Konferenz" }, plural: { en: "Conference archive", de: "Konferenzarchiv" } },
  admin: { useAsTitle: "title", defaultColumns: ["title", "year", "city"], group: { en: "Events", de: "Veranstaltungen" } },
  access: { read: anyone, create: isEditor, update: isEditor, delete: isEditor },
  hooks: { afterChange: [deployAfterChange], afterDelete: [deployAfterDelete] },
  defaultSort: "-year",
  fields: [
    { name: "title", type: "text", localized: true, required: true },
    {
      type: "row",
      fields: [
        { name: "year", type: "number", required: true, admin: { width: "25%" } },
        { name: "edition", type: "number", admin: { width: "25%" } },
        { name: "dateLabel", type: "text", localized: true, admin: { width: "50%", placeholder: "18–20 September 2023" } },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "start", type: "date", admin: { width: "25%", date: { pickerAppearance: "dayOnly" } } },
        { name: "end", type: "date", admin: { width: "25%", date: { pickerAppearance: "dayOnly" } } },
        { name: "city", type: "text", admin: { width: "25%" } },
        { name: "venue", type: "text", admin: { width: "25%" } },
      ],
    },
    { name: "summary", type: "richText", localized: true },
    { name: "topics", type: "text", hasMany: true },
    {
      name: "keynotes",
      type: "array",
      fields: [
        { type: "row", fields: [{ name: "name", type: "text", required: true }, { name: "affiliation", type: "text" }] },
        { name: "url", type: "text" },
        { name: "photo", type: "upload", relationTo: "media" },
      ],
    },
    { name: "image", type: "upload", relationTo: "media" },
    { name: "website", type: "text" },
    slugField(),
  ],
};
