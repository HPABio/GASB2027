import type { CollectionConfig } from "payload";
import { isEditor, isEditorField } from "../access";
import { slugField } from "../fields";
import { deployAfterChange, deployAfterDelete } from "../hooks/deploy";

/**
 * Job board. Anyone can submit a job from the website; it arrives as "pending" and is only
 * public after an editor sets it to "published".
 */
export const Jobs: CollectionConfig = {
  slug: "jobs",
  labels: { singular: { en: "Job", de: "Stelle" }, plural: { en: "Job board", de: "Stellenbörse" } },
  admin: { useAsTitle: "title", defaultColumns: ["title", "organization", "type", "status", "createdAt"], group: { en: "Community", de: "Community" } },
  access: {
    read: ({ req }) => (req.user ? true : { status: { equals: "published" } }),
    create: () => true,
    update: isEditor,
    delete: isEditor,
  },
  hooks: {
    beforeChange: [
      ({ data, req, operation, originalDoc }) => {
        if (!req.user) data.status = "pending"; // public submissions never self-publish
        if (data.status === "published" && originalDoc?.status !== "published") data.published = new Date().toISOString();
        if (operation === "create" && !data.slug && data.title) data.slug = `${String(data.title).toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 60)}-${Date.now().toString(36)}`;
        return data;
      },
    ],
    afterChange: [deployAfterChange],
    afterDelete: [deployAfterDelete],
  },
  fields: [
    { name: "title", type: "text", required: true, maxLength: 200 },
    { type: "row", fields: [{ name: "organization", type: "text", required: true, maxLength: 160, admin: { width: "50%" } }, { name: "location", type: "text", maxLength: 120, admin: { width: "50%" } }] },
    {
      type: "row",
      fields: [
        {
          name: "type",
          type: "select",
          required: true,
          defaultValue: "job",
          admin: { width: "50%" },
          options: [
            { label: "PhD position", value: "phd" },
            { label: "Postdoc", value: "postdoc" },
            { label: "Job", value: "job" },
            { label: "Internship / thesis", value: "internship" },
          ],
        },
        { name: "deadline", type: "date", admin: { width: "50%", date: { pickerAppearance: "dayOnly" } } },
      ],
    },
    { name: "url", type: "text", required: true, maxLength: 500 },
    { name: "description", type: "textarea", maxLength: 2000 },
    { name: "contactEmail", type: "email", required: true, access: { read: isEditorField }, admin: { description: "Not shown on the website." } },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "pending",
      admin: { position: "sidebar" },
      options: [
        { label: { en: "Waiting for review", de: "Wartet auf Prüfung" }, value: "pending" },
        { label: { en: "Published", de: "Veröffentlicht" }, value: "published" },
        { label: { en: "Rejected", de: "Abgelehnt" }, value: "rejected" },
      ],
    },
    { name: "published", type: "date", admin: { position: "sidebar", readOnly: true } },
    { ...slugField(), required: false, unique: true },
  ],
};
