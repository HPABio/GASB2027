import type { CollectionConfig } from "payload";
import { anyone, isEditor } from "../access";
import { slugField, factFields } from "../fields";
import { deployAfterChange, deployAfterDelete } from "../hooks/deploy";

export const Programs: CollectionConfig = {
  slug: "programs",
  labels: { singular: { en: "Master's programme", de: "Masterstudiengang" }, plural: { en: "Atlas: master's programmes", de: "Atlas: Masterstudiengänge" } },
  admin: { useAsTitle: "degree", defaultColumns: ["degree", "university", "city"], group: { en: "Atlas", de: "Atlas" } },
  access: { read: anyone, create: isEditor, update: isEditor, delete: isEditor },
  hooks: { afterChange: [deployAfterChange], afterDelete: [deployAfterDelete] },
  fields: [
    { name: "degree", type: "text", required: true },
    { name: "university", type: "text", required: true },
    {
      type: "row",
      fields: [
        { name: "city", type: "text", required: true, admin: { width: "50%" } },
        { name: "lat", type: "number", required: true, admin: { width: "25%", step: 0.0001 } },
        { name: "lng", type: "number", required: true, admin: { width: "25%", step: 0.0001 } },
      ],
    },
    { type: "row", fields: [{ name: "duration", type: "text", admin: { width: "33%" } }, { name: "language", type: "text", localized: true, admin: { width: "33%" } }, { name: "synbioFocus", type: "text", localized: true, admin: { width: "33%" } }] },
    { name: "topics", type: "text", hasMany: true },
    { name: "website", type: "text" },
    { name: "facts", type: "array", labels: { singular: "Fact", plural: "Programme facts" }, fields: factFields },
    { name: "synbioFacts", type: "array", labels: { singular: "Fact", plural: "Synthetic biology at this university" }, fields: factFields },
    { name: "contact", type: "array", fields: factFields },
    slugField("degree"),
  ],
};
