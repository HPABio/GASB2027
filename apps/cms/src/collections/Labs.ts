import type { CollectionConfig } from "payload";
import { anyone, isEditor } from "../access";
import { slugField } from "../fields";
import { deployAfterChange, deployAfterDelete } from "../hooks/deploy";

export const Labs: CollectionConfig = {
  slug: "labs",
  labels: { singular: { en: "Lab", de: "Labor" }, plural: { en: "Atlas: labs", de: "Atlas: Labore" } },
  admin: { useAsTitle: "pi", defaultColumns: ["pi", "institute", "city"], group: { en: "Atlas", de: "Atlas" } },
  access: { read: anyone, create: isEditor, update: isEditor, delete: isEditor },
  hooks: { afterChange: [deployAfterChange], afterDelete: [deployAfterDelete] },
  defaultSort: "city",
  fields: [
    { name: "pi", label: { en: "Group leader (PI)", de: "Gruppenleitung" }, type: "text", required: true },
    { name: "institute", type: "text", required: true },
    { name: "address", type: "text" },
    {
      type: "row",
      fields: [
        { name: "city", type: "text", required: true, admin: { width: "40%" } },
        { name: "postalCode", type: "text", admin: { width: "20%" } },
        { name: "lat", type: "number", required: true, admin: { width: "20%", step: 0.0001, description: "Latitude, e.g. 50.80" } },
        { name: "lng", type: "number", required: true, admin: { width: "20%", step: 0.0001, description: "Longitude, e.g. 8.77" } },
      ],
    },
    { name: "description", type: "richText", localized: true },
    { name: "photo", type: "upload", relationTo: "media" },
    { type: "row", fields: [{ name: "website", type: "text", admin: { width: "50%" } }, { name: "email", type: "email", admin: { width: "50%" } }] },
    slugField("pi"),
  ],
};
