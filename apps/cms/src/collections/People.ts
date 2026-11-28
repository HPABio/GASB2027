import type { CollectionConfig } from "payload";
import { anyone, isEditor } from "../access";
import { slugField } from "../fields";
import { deployAfterChange, deployAfterDelete } from "../hooks/deploy";

export const People: CollectionConfig = {
  slug: "people",
  labels: { singular: { en: "Person", de: "Person" }, plural: { en: "Team & advisory board", de: "Team & Beirat" } },
  admin: { useAsTitle: "name", defaultColumns: ["name", "group", "role", "order"], group: { en: "Association", de: "Verein" } },
  access: { read: anyone, create: isEditor, update: isEditor, delete: isEditor },
  hooks: { afterChange: [deployAfterChange], afterDelete: [deployAfterDelete] },
  defaultSort: "order",
  fields: [
    { name: "name", type: "text", required: true },
    {
      type: "row",
      fields: [
        {
          name: "group",
          type: "select",
          required: true,
          admin: { width: "50%" },
          options: [
            { label: { en: "Steering committee", de: "Steering Committee" }, value: "steering" },
            { label: { en: "Project lead", de: "Projektleitung" }, value: "project-lead" },
            { label: { en: "Active member", de: "Aktives Mitglied" }, value: "active" },
            { label: { en: "Advisory board – chair", de: "Beirat – Vorsitz" }, value: "advisory-chair" },
            { label: { en: "Advisory board – member", de: "Beirat – Mitglied" }, value: "advisory" },
            { label: { en: "Office / shared contact", de: "Geschäftsstelle / Funktionspostfach" }, value: "office" },
          ],
        },
        { name: "order", type: "number", defaultValue: 0, admin: { width: "50%", description: "Lower numbers appear first." } },
      ],
    },
    { name: "role", type: "text", localized: true },
    { name: "affiliation", type: "text" },
    { name: "photo", type: "upload", relationTo: "media" },
    { name: "bio", type: "richText", localized: true },
    {
      type: "row",
      fields: [
        { name: "email", type: "email", admin: { width: "50%" } },
        { name: "linkedin", type: "text", admin: { width: "50%" } },
      ],
    },
    { type: "row", fields: [{ name: "x", type: "text", admin: { width: "50%" } }, { name: "website", type: "text", admin: { width: "50%" } }] },
    slugField("name"),
  ],
};
