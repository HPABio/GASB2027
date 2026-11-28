import type { Field, TextField } from "payload";
import { slugify } from "../lib/slugify";

/** URL slug, unique, auto-filled from another field on create. */
export const slugField = (from = "title"): TextField => ({
  name: "slug",
  type: "text",
  required: true,
  unique: true,
  index: true,
  admin: { position: "sidebar", description: "Part of the URL. Lowercase letters, numbers and dashes." },
  hooks: {
    beforeValidate: [
      ({ value, siblingData, operation }) => {
        if (value) return slugify(String(value));
        const src = siblingData?.[from];
        const text = typeof src === "object" && src ? (src.en ?? Object.values(src)[0]) : src;
        return operation === "create" && text ? slugify(String(text)) : value;
      },
    ],
  },
});

/** A link that can point inside the site ("/atlas/") or outside ("https://…"). */
export const linkFields = (prefix = ""): Field[] => [
  { name: `${prefix}label`, type: "text", localized: true },
  { name: `${prefix}href`, type: "text", admin: { description: "Site path like /membership/ or a full URL" } },
];

/** Fields for one programme fact row (Master Atlas). */
export const factFields: Field[] = [
  { name: "label", type: "text", localized: true, required: true },
  { name: "value", type: "textarea", localized: true },
  { name: "links", type: "array", fields: [{ name: "text", type: "text" }, { name: "href", type: "text" }] },
];

export const legacyUrlField: Field = {
  name: "legacyUrl",
  type: "text",
  admin: { position: "sidebar", readOnly: true, description: "Address on the old WordPress site (used for redirects)" },
};
