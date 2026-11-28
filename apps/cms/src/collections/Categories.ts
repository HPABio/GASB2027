import type { CollectionConfig } from "payload";
import { anyone, isEditor } from "../access";
import { slugField } from "../fields";
import { deployAfterChange } from "../hooks/deploy";

export const Categories: CollectionConfig = {
  slug: "categories",
  labels: { singular: { en: "Category", de: "Kategorie" }, plural: { en: "Categories", de: "Kategorien" } },
  admin: { useAsTitle: "name", group: { en: "News", de: "Neuigkeiten" } },
  access: { read: anyone, create: isEditor, update: isEditor, delete: isEditor },
  hooks: { afterChange: [deployAfterChange] },
  fields: [{ name: "name", type: "text", localized: true, required: true }, slugField("name"), { name: "description", type: "textarea", localized: true }],
};
