import type { CollectionConfig } from "payload";
import { anyone, isEditor } from "../access";
import { deployAfterChange } from "../hooks/deploy";

export const Redirects: CollectionConfig = {
  slug: "redirects",
  labels: { singular: { en: "Redirect", de: "Weiterleitung" }, plural: { en: "Redirects", de: "Weiterleitungen" } },
  admin: { useAsTitle: "from", defaultColumns: ["from", "to"], group: { en: "Administration", de: "Verwaltung" } },
  access: { read: anyone, create: isEditor, update: isEditor, delete: isEditor },
  hooks: { afterChange: [deployAfterChange] },
  fields: [
    { name: "from", type: "text", required: true, unique: true, admin: { description: "Old path, e.g. /gasb-team/" } },
    { name: "to", type: "text", required: true, admin: { description: "New path, e.g. /about/team/" } },
  ],
};
