import type { CollectionConfig } from "payload";
import { anyone, isEditor } from "../access";
import { slugField } from "../fields";
import { deployAfterChange, deployAfterDelete } from "../hooks/deploy";

export const Partners: CollectionConfig = {
  slug: "partners",
  labels: { singular: { en: "Project or partner", de: "Projekt oder Partner" }, plural: { en: "Projects & partners", de: "Projekte & Partner" } },
  admin: { useAsTitle: "name", group: { en: "Association", de: "Verein" } },
  access: { read: anyone, create: isEditor, update: isEditor, delete: isEditor },
  hooks: { afterChange: [deployAfterChange], afterDelete: [deployAfterDelete] },
  fields: [
    { name: "name", type: "text", required: true },
    {
      name: "kind",
      type: "select",
      defaultValue: "collaboration",
      options: [
        { label: "Project", value: "project" },
        { label: "Collaboration", value: "collaboration" },
        { label: "Event format", value: "format" },
      ],
    },
    { name: "url", type: "text" },
    { name: "logo", type: "upload", relationTo: "media" },
    { name: "description", type: "textarea", localized: true },
    slugField("name"),
  ],
};
