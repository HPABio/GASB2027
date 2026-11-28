import type { CollectionConfig } from "payload";
import { isEditor } from "../access";

/** Messages from the website's contact form. Only staff can read them. */
export const ContactMessages: CollectionConfig = {
  slug: "contact-messages",
  labels: { singular: { en: "Contact message", de: "Kontaktnachricht" }, plural: { en: "Inbox", de: "Posteingang" } },
  admin: { useAsTitle: "subjectLine", defaultColumns: ["subjectLine", "email", "topic", "handled", "createdAt"], group: { en: "Community", de: "Community" } },
  access: { create: () => true, read: isEditor, update: isEditor, delete: isEditor },
  hooks: {
    beforeChange: [
      ({ data, req, operation }) => {
        if (operation === "create" && !req.user) data.handled = false;
        data.subjectLine = `${data.name ?? "?"} – ${data.topic ?? "general"}`;
        return data;
      },
    ],
  },
  fields: [
    { name: "subjectLine", type: "text", admin: { hidden: true } },
    { type: "row", fields: [{ name: "name", type: "text", required: true, maxLength: 120 }, { name: "email", type: "email", required: true }] },
    { type: "row", fields: [{ name: "topic", type: "text", maxLength: 40 }, { name: "locale", type: "text", maxLength: 5 }] },
    { name: "message", type: "textarea", required: true, maxLength: 5000 },
    { name: "handled", type: "checkbox", defaultValue: false, admin: { position: "sidebar" } },
    { name: "notes", type: "textarea", admin: { position: "sidebar", description: "Internal notes" } },
  ],
};
