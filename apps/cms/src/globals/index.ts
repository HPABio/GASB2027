import type { GlobalConfig } from "payload";
import { anyone, isEditor } from "../access";
import { deployAfterGlobal } from "../hooks/deploy";

const access = { read: anyone, update: isEditor };
const hooks = { afterChange: [deployAfterGlobal] };
const group = { en: "Site", de: "Website" };

export const Settings: GlobalConfig = {
  slug: "settings",
  label: { en: "Site settings", de: "Website-Einstellungen" },
  admin: { group },
  access,
  hooks,
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: { en: "Identity", de: "Identität" },
          fields: [
            { type: "row", fields: [{ name: "name", type: "text", required: true }, { name: "email", type: "email", required: true }] },
            { name: "legalName", type: "text", required: true },
            { name: "germanName", type: "text" },
            { name: "tagline", type: "text", localized: true },
            { name: "description", type: "textarea", localized: true, admin: { description: "Default meta description for search engines" } },
          ],
        },
        {
          label: { en: "Address & register", de: "Adresse & Register" },
          fields: [
            {
              name: "address",
              type: "group",
              fields: [
                { name: "street", type: "text" },
                { type: "row", fields: [{ name: "postalCode", type: "text" }, { name: "city", type: "text" }] },
                { name: "country", type: "text", localized: true },
              ],
            },
            { name: "register", type: "group", fields: [{ type: "row", fields: [{ name: "court", type: "text" }, { name: "number", type: "text" }, { name: "taxNumber", type: "text" }] }] },
            { name: "board", type: "array", labels: { singular: "Board member", plural: "Board (Vorstand)" }, fields: [{ type: "row", fields: [{ name: "name", type: "text", required: true }, { name: "role", type: "text", localized: true }] }] },
            { name: "editorial", type: "text", hasMany: true, admin: { description: "Editorial team named in the imprint" } },
          ],
        },
        {
          label: { en: "Links", de: "Links" },
          fields: [
            {
              name: "social",
              type: "array",
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "platform", type: "select", required: true, options: ["linkedin", "instagram", "facebook", "x", "bluesky", "mastodon", "youtube"].map((v) => ({ label: v, value: v })) },
                    { name: "url", type: "text", required: true },
                    { name: "handle", type: "text" },
                  ],
                },
              ],
            },
            { name: "membershipFormUrl", type: "text", required: true, admin: { description: "Online application form (Webling)" } },
            { name: "memberPortalUrl", type: "text", required: true },
            { name: "statutes", type: "group", fields: [{ name: "label", type: "text", localized: true }, { name: "href", type: "text" }, { name: "file", type: "upload", relationTo: "media" }] },
            { name: "sepaForm", type: "group", fields: [{ name: "label", type: "text", localized: true }, { name: "href", type: "text" }, { name: "file", type: "upload", relationTo: "media" }] },
          ],
        },
        {
          label: { en: "Announcement", de: "Hinweisbanner" },
          fields: [
            {
              name: "announcement",
              type: "group",
              fields: [
                { name: "enabled", type: "checkbox", defaultValue: false },
                { name: "text", type: "text", localized: true },
                { name: "href", type: "text" },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export const Home: GlobalConfig = {
  slug: "home",
  label: { en: "Home page", de: "Startseite" },
  admin: { group },
  access,
  hooks,
  fields: [
    { name: "heroTitle", type: "textarea", localized: true, required: true },
    { name: "heroBody", type: "textarea", localized: true },
    {
      name: "pillars",
      type: "array",
      labels: { singular: "Pillar", plural: "What we do" },
      maxRows: 6,
      fields: [
        { name: "title", type: "text", localized: true, required: true },
        { name: "body", type: "textarea", localized: true },
        { type: "row", fields: [{ name: "href", type: "text", required: true }, { name: "linkLabel", type: "text", localized: true }] },
      ],
    },
  ],
};

export const Membership: GlobalConfig = {
  slug: "membership",
  label: { en: "Membership", de: "Mitgliedschaft" },
  admin: { group },
  access,
  hooks,
  fields: [
    { name: "intro", type: "textarea", localized: true },
    { name: "benefits", type: "array", fields: [{ name: "title", type: "text", localized: true, required: true }, { name: "body", type: "textarea", localized: true }] },
    {
      name: "fees",
      type: "array",
      labels: { singular: "Fee", plural: "Annual fees" },
      fields: [
        { type: "row", fields: [{ name: "label", type: "text", localized: true, required: true }, { name: "amount", type: "number", required: true, admin: { description: "EUR per year" } }] },
        { name: "note", type: "text", localized: true },
      ],
    },
    { name: "active", label: { en: "Active membership text", de: "Text aktive Mitgliedschaft" }, type: "textarea", localized: true },
    { name: "contact", type: "group", fields: [{ type: "row", fields: [{ name: "name", type: "text", localized: true }, { name: "email", type: "email" }] }] },
  ],
};
