import type { CollectionConfig } from "payload";
import { isStaff, publishedOrStaff } from "../access";
import { slugField, legacyUrlField } from "../fields";
import { deployAfterChange, deployAfterDelete } from "../hooks/deploy";
import { previewUrl } from "../lib/preview";

export const Events: CollectionConfig = {
  slug: "events",
  labels: { singular: { en: "Event", de: "Veranstaltung" }, plural: { en: "Events", de: "Veranstaltungen" } },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "start", "kind", "city", "_status"],
    group: { en: "Events", de: "Veranstaltungen" },
    preview: (doc, { locale }) => previewUrl(`/events/${doc.slug}/`, locale),
  },
  versions: { drafts: true, maxPerDoc: 20 },
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isStaff },
  hooks: { afterChange: [deployAfterChange], afterDelete: [deployAfterDelete] },
  defaultSort: "-start",
  fields: [
    { name: "title", type: "text", localized: true, required: true },
    {
      type: "row",
      fields: [
        { name: "start", type: "date", required: true, admin: { width: "33%", date: { pickerAppearance: "dayOnly", displayFormat: "d MMM yyyy" } } },
        { name: "end", type: "date", admin: { width: "33%", date: { pickerAppearance: "dayOnly", displayFormat: "d MMM yyyy" } } },
        { name: "timeLabel", type: "text", admin: { width: "33%", placeholder: "10:00 – 16:00" } },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "venue", type: "text", admin: { width: "40%" } },
        { name: "city", type: "text", admin: { width: "30%" } },
        { name: "country", type: "text", admin: { width: "30%" } },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "kind",
          type: "select",
          required: true,
          defaultValue: "community",
          admin: { width: "50%" },
          options: [
            { label: { en: "Organised by GASB", de: "Von der GASB organisiert" }, value: "gasb" },
            { label: { en: "With partners", de: "Mit Partnern" }, value: "partner" },
            { label: { en: "Community / recommended", de: "Community / empfohlen" }, value: "community" },
          ],
        },
        {
          name: "format",
          type: "select",
          required: true,
          defaultValue: "in-person",
          admin: { width: "50%" },
          options: [
            { label: "In person", value: "in-person" },
            { label: "Online", value: "online" },
            { label: "Hybrid", value: "hybrid" },
          ],
        },
      ],
    },
    { name: "website", type: "text", admin: { placeholder: "https://" } },
    { name: "summary", type: "textarea", localized: true },
    { name: "body", type: "richText", localized: true },
    { name: "image", type: "upload", relationTo: "media" },
    slugField(),
    { name: "tags", type: "text", hasMany: true, admin: { position: "sidebar" } },
    legacyUrlField,
  ],
};
