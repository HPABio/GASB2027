import type { Block } from "payload";

/** Page-builder blocks. Their slugs match the website's block `type`s. */
export const RichTextBlock: Block = {
  slug: "richText",
  labels: { singular: "Text", plural: "Text" },
  fields: [{ name: "body", type: "richText", localized: true }],
};

export const FeaturesBlock: Block = {
  slug: "features",
  labels: { singular: "Feature list", plural: "Feature lists" },
  fields: [
    { name: "heading", type: "text", localized: true },
    { name: "intro", type: "textarea", localized: true },
    {
      name: "items",
      type: "array",
      fields: [
        { name: "title", type: "text", localized: true, required: true },
        { name: "body", type: "textarea", localized: true },
        {
          name: "icon",
          type: "select",
          options: ["flask", "factory", "landmark", "users", "shield"].map((v) => ({ label: v, value: v })),
        },
        { name: "href", type: "text" },
      ],
    },
  ],
};

export const FormatsBlock: Block = {
  slug: "formats",
  labels: { singular: "Formats list (logo + text)", plural: "Formats lists" },
  fields: [
    { name: "heading", type: "text", localized: true },
    {
      name: "items",
      type: "array",
      fields: [
        { name: "title", type: "text", localized: true, required: true },
        { name: "body", type: "textarea", localized: true },
        { name: "logo", type: "upload", relationTo: "media" },
        { name: "href", type: "text" },
        { name: "cta", type: "text", localized: true },
      ],
    },
  ],
};

export const CtaBlock: Block = {
  slug: "cta",
  labels: { singular: "Call to action", plural: "Calls to action" },
  fields: [
    { name: "heading", type: "text", localized: true, required: true },
    { name: "body", type: "textarea", localized: true },
    { name: "primary", type: "group", fields: [{ name: "label", type: "text", localized: true }, { name: "href", type: "text" }] },
    { name: "secondary", type: "group", fields: [{ name: "label", type: "text", localized: true }, { name: "href", type: "text" }] },
  ],
};

export const FaqBlock: Block = {
  slug: "faq",
  labels: { singular: "FAQ", plural: "FAQs" },
  fields: [
    { name: "heading", type: "text", localized: true },
    { name: "items", type: "array", fields: [{ name: "q", label: "Question", type: "text", localized: true, required: true }, { name: "a", label: "Answer", type: "richText", localized: true }] },
  ],
};

export const QuoteBlock: Block = {
  slug: "quote",
  labels: { singular: "Quote", plural: "Quotes" },
  fields: [
    { name: "quote", type: "textarea", localized: true, required: true },
    { name: "author", type: "text" },
    { name: "role", type: "text", localized: true },
  ],
};

export const PositionsBlock: Block = {
  slug: "positions",
  labels: { singular: "Party positions (question × party)", plural: "Party positions" },
  fields: [
    { name: "heading", type: "text", localized: true, required: true },
    { name: "intro", type: "textarea", localized: true },
    { name: "source", type: "text", localized: true },
    {
      name: "questions",
      type: "array",
      fields: [
        { name: "title", type: "text", localized: true, required: true },
        { name: "question", type: "textarea", localized: true },
        { name: "answers", type: "array", fields: [{ name: "party", type: "text", required: true }, { name: "answer", type: "richText", localized: true }] },
      ],
    },
  ],
};

export const PostListBlock: Block = {
  slug: "postList",
  labels: { singular: "Latest news from a category", plural: "News lists" },
  fields: [
    { name: "heading", type: "text", localized: true, required: true },
    { name: "category", type: "relationship", relationTo: "categories", required: true },
    { name: "limit", type: "number", defaultValue: 6 },
  ],
};

export const pageBlocks = [RichTextBlock, FeaturesBlock, FormatsBlock, CtaBlock, FaqBlock, QuoteBlock, PositionsBlock, PostListBlock];
