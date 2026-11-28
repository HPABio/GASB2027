import type { CollectionConfig } from "payload";
import { anyone, isEditor, publishedOrStaff } from "../access";
import { slugField } from "../fields";
import { deployAfterChange, deployAfterDelete } from "../hooks/deploy";
import { previewUrl } from "../lib/preview";

const group = { en: "SynBio guide", de: "SynBio-Leitfaden" };
const hooks = { afterChange: [deployAfterChange], afterDelete: [deployAfterDelete] };
const access = { read: anyone, create: isEditor, update: isEditor, delete: isEditor };

export const GuideChapters: CollectionConfig = {
  slug: "guide-chapters",
  labels: { singular: { en: "Chapter", de: "Kapitel" }, plural: { en: "Chapters", de: "Kapitel" } },
  admin: { useAsTitle: "title", defaultColumns: ["order", "title", "interactive", "_status"], group, preview: (doc, { locale }) => previewUrl(`/synbio/${doc.slug}/`, locale) },
  versions: { drafts: true, maxPerDoc: 30 },
  access: { ...access, read: publishedOrStaff },
  hooks,
  defaultSort: "order",
  fields: [
    { type: "row", fields: [{ name: "order", type: "number", required: true, admin: { width: "20%" } }, { name: "title", type: "text", localized: true, required: true, admin: { width: "80%" } }] },
    { name: "summary", type: "textarea", localized: true, required: true },
    { name: "keyIdeas", type: "text", hasMany: true, localized: true, admin: { description: "Three to five one-sentence takeaways" } },
    { name: "body", type: "richText", localized: true },
    {
      name: "interactive",
      type: "select",
      admin: { description: "Interactive module shown at the end of the chapter. To place a module inside the text, write a paragraph like ::interactive[toolbox]" },
      options: ["definitions", "parts-builder", "dbtl-cycle", "analogies", "toolbox", "circuits", "applications", "safety-layers", "regulation-flow", "myths", "timeline"].map((v) => ({ label: v, value: v })),
    },
    { name: "readingMinutes", type: "number", defaultValue: 5 },
    { name: "sources", type: "array", fields: [{ type: "row", fields: [{ name: "label", type: "text", required: true }, { name: "url", type: "text", required: true }] }] },
    slugField(),
  ],
};

export const Glossary: CollectionConfig = {
  slug: "glossary",
  labels: { singular: { en: "Glossary term", de: "Glossarbegriff" }, plural: { en: "Glossary", de: "Glossar" } },
  admin: { useAsTitle: "term", defaultColumns: ["term", "chapter"], group },
  access,
  hooks,
  defaultSort: "slug",
  fields: [
    { name: "term", type: "text", localized: true, required: true },
    { name: "definition", type: "textarea", localized: true, required: true },
    { name: "related", type: "text", hasMany: true, admin: { description: "Slugs of related terms" } },
    { name: "chapter", type: "text", admin: { description: "Slug of the chapter that explains it" } },
    slugField("term"),
  ],
};

export const Milestones: CollectionConfig = {
  slug: "milestones",
  labels: { singular: { en: "Milestone", de: "Meilenstein" }, plural: { en: "Timeline", de: "Zeitleiste" } },
  admin: { useAsTitle: "title", defaultColumns: ["year", "title", "category"], group },
  access,
  hooks,
  defaultSort: "year",
  fields: [
    { type: "row", fields: [{ name: "year", type: "number", required: true, admin: { width: "25%" } }, { name: "title", type: "text", localized: true, required: true, admin: { width: "75%" } }] },
    { name: "body", type: "textarea", localized: true },
    {
      name: "category",
      type: "select",
      required: true,
      options: [
        { label: "Tools", value: "tools" },
        { label: "Organisms", value: "organisms" },
        { label: "Medicine", value: "medicine" },
        { label: "Industry", value: "industry" },
        { label: "Society & policy", value: "society" },
      ],
    },
    { name: "source", type: "text" },
  ],
};

export const Applications: CollectionConfig = {
  slug: "applications",
  labels: { singular: { en: "Application", de: "Anwendung" }, plural: { en: "Applications", de: "Anwendungen" } },
  admin: { useAsTitle: "title", defaultColumns: ["title", "sector", "maturity"], group },
  access,
  hooks,
  fields: [
    { name: "title", type: "text", localized: true, required: true },
    {
      type: "row",
      fields: [
        {
          name: "sector",
          type: "select",
          required: true,
          admin: { width: "50%" },
          options: ["health", "food", "materials", "chemicals", "environment", "diagnostics"].map((v) => ({ label: v, value: v })),
        },
        {
          name: "maturity",
          type: "select",
          required: true,
          admin: { width: "50%" },
          options: [
            { label: "Research", value: "research" },
            { label: "Pilot", value: "pilot" },
            { label: "On the market", value: "market" },
          ],
        },
      ],
    },
    { name: "body", type: "textarea", localized: true },
    { type: "row", fields: [{ name: "example", type: "text" }, { name: "where", type: "text" }] },
    { name: "source", type: "text" },
    slugField(),
  ],
};

export const Faqs: CollectionConfig = {
  slug: "faqs",
  labels: { singular: "FAQ", plural: "FAQs" },
  admin: { useAsTitle: "q", defaultColumns: ["q", "topic"], group },
  access,
  hooks,
  fields: [
    { name: "q", label: { en: "Question", de: "Frage" }, type: "text", localized: true, required: true },
    { name: "a", label: { en: "Answer", de: "Antwort" }, type: "richText", localized: true },
    {
      name: "topic",
      type: "select",
      required: true,
      options: [
        { label: "Synthetic biology", value: "synbio" },
        { label: "Safety", value: "safety" },
        { label: "Membership", value: "membership" },
      ],
    },
    slugField("q"),
  ],
};

export const Quiz: CollectionConfig = {
  slug: "quiz",
  labels: { singular: { en: "Myth-or-fact statement", de: "Mythos-oder-Fakt-Aussage" }, plural: { en: "Myth-or-fact quiz", de: "Mythos-oder-Fakt-Quiz" } },
  admin: { useAsTitle: "statement", defaultColumns: ["statement", "verdict"], group },
  access,
  hooks,
  fields: [
    { name: "statement", type: "text", localized: true, required: true },
    {
      name: "verdict",
      type: "select",
      required: true,
      options: [
        { label: { en: "Myth", de: "Mythos" }, value: "myth" },
        { label: { en: "Fact", de: "Fakt" }, value: "fact" },
        { label: { en: "It's complicated", de: "Es ist kompliziert" }, value: "nuance" },
      ],
    },
    { name: "explanation", type: "textarea", localized: true, required: true },
    { name: "source", type: "text" },
    slugField("statement"),
  ],
};
