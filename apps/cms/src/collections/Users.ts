import type { CollectionConfig } from "payload";
import { isAdmin, isAdminField } from "../access";

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: { en: "User", de: "Nutzer:in" }, plural: { en: "Users", de: "Nutzer:innen" } },
  auth: { tokenExpiration: 60 * 60 * 24 * 7, maxLoginAttempts: 8, lockTime: 10 * 60 * 1000 },
  admin: { useAsTitle: "name", defaultColumns: ["name", "email", "role"], group: { en: "Administration", de: "Verwaltung" } },
  access: {
    read: ({ req }) => (req.user?.role === "admin" ? true : req.user ? { id: { equals: req.user.id } } : false),
    create: isAdmin,
    delete: isAdmin,
    update: ({ req }) => (req.user?.role === "admin" ? true : req.user ? { id: { equals: req.user.id } } : false),
    admin: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: "name", type: "text", required: true },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      saveToJWT: true,
      access: { update: isAdminField, create: isAdminField },
      options: [
        { label: { en: "Admin – everything incl. users", de: "Admin – alles inkl. Nutzer:innen" }, value: "admin" },
        { label: { en: "Editor – all content", de: "Redaktion – alle Inhalte" }, value: "editor" },
        { label: { en: "Author – news and events (drafts)", de: "Autor:in – News und Termine (Entwürfe)" }, value: "author" },
      ],
    },
  ],
};
