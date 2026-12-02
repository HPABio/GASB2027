import type { Block, Field } from "payload";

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


// ------------------------------------------------------------------ layout blocks
// Inspired by the block catalogue of payload-components (MIT, github.com/Ducksss/payload-components);
// fields are our own and the blocks render in the Astro website (apps/web/src/components/blocks).

const link = (name: string, label: Record<string, string>): Field => ({
  name,
  label,
  type: "group",
  fields: [
    {
      type: "row",
      fields: [
        { name: "label", type: "text", localized: true, admin: { width: "50%" } },
        { name: "href", type: "text", admin: { width: "50%", description: { en: "/path/ for pages on this site, or a full URL", de: "/pfad/ für Seiten dieser Website oder eine vollständige URL" } } },
      ],
    },
  ],
});
const thumb = (slug: string) => ({ imageURL: `/blocks/${slug}.svg`, imageAltText: slug });
const G = {
  layout: { en: "Layout", de: "Layout" },
  lists: { en: "Lists from the website", de: "Listen aus der Website" },
  text: { en: "Text", de: "Text" },
};

export const HeroBlock: Block = {
  slug: "hero",
  ...thumb("hero"),
  labels: { singular: { en: "Hero", de: "Hero" }, plural: { en: "Heroes", de: "Heroes" } },
  admin: { group: G.layout },
  fields: [
    { name: "heading", type: "text", localized: true, required: true, admin: { description: { en: "Used as the page title when this is the first block.", de: "Wird als Seitentitel verwendet, wenn dies der erste Block ist." } } },
    { name: "body", type: "textarea", localized: true },
    { name: "image", type: "upload", relationTo: "media" },
    link("primary", { en: "Main button", de: "Hauptbutton" }),
    link("secondary", { en: "Second button", de: "Zweiter Button" }),
  ],
};

export const SplitBlock: Block = {
  slug: "split",
  ...thumb("split"),
  labels: { singular: { en: "Image and text rows", de: "Bild-Text-Reihen" }, plural: { en: "Image and text rows", de: "Bild-Text-Reihen" } },
  admin: { group: G.layout },
  fields: [
    { name: "heading", type: "text", localized: true },
    {
      name: "rows",
      type: "array",
      minRows: 1,
      admin: { description: { en: "Images alternate between left and right.", de: "Bilder wechseln zwischen links und rechts." } },
      fields: [
        { name: "title", type: "text", localized: true, required: true },
        { name: "body", type: "textarea", localized: true, required: true },
        { name: "image", type: "upload", relationTo: "media" },
        link("link", { en: "Link", de: "Link" }),
      ],
    },
  ],
};

export const StatsBlock: Block = {
  slug: "stats",
  ...thumb("stats"),
  labels: { singular: { en: "Numbers", de: "Zahlen" }, plural: { en: "Numbers", de: "Zahlen" } },
  admin: { group: G.layout },
  fields: [
    { name: "heading", type: "text", localized: true },
    {
      name: "items",
      type: "array",
      minRows: 1,
      maxRows: 6,
      fields: [
        {
          type: "row",
          fields: [
            { name: "value", type: "text", required: true, admin: { width: "35%", description: { en: "e.g. 260 or 2017", de: "z. B. 260 oder 2017" } } },
            { name: "label", type: "text", localized: true, required: true, admin: { width: "65%" } },
          ],
        },
      ],
    },
  ],
};

export const StepsBlock: Block = {
  slug: "steps",
  ...thumb("steps"),
  labels: { singular: { en: "Steps / timeline", de: "Schritte / Zeitleiste" }, plural: { en: "Steps", de: "Schritte" } },
  admin: { group: G.layout },
  fields: [
    { name: "heading", type: "text", localized: true },
    { name: "intro", type: "textarea", localized: true },
    {
      name: "items",
      type: "array",
      minRows: 1,
      fields: [
        { name: "title", type: "text", localized: true, required: true },
        { name: "when", type: "text", localized: true, admin: { description: { en: "Optional date or phase, e.g. “Spring 2026”", de: "Optional Datum oder Phase, z. B. „Frühjahr 2026“" } } },
        { name: "body", type: "textarea", localized: true },
      ],
    },
  ],
};

export const PeopleBlock: Block = {
  slug: "people",
  ...thumb("people"),
  labels: { singular: { en: "People", de: "Personen" }, plural: { en: "People", de: "Personen" } },
  admin: { group: G.lists },
  fields: [
    { name: "heading", type: "text", localized: true },
    { name: "intro", type: "textarea", localized: true },
    { name: "people", type: "relationship", relationTo: "people", hasMany: true, admin: { description: { en: "Pick from Team & advisory board. The order here is kept.", de: "Aus Team & Beirat auswählen. Die Reihenfolge bleibt erhalten." } } },
  ],
};

export const LogosBlock: Block = {
  slug: "logos",
  ...thumb("logos"),
  labels: { singular: { en: "Logos (partners, sponsors)", de: "Logos (Partner, Sponsoren)" }, plural: { en: "Logos", de: "Logos" } },
  admin: { group: G.layout },
  fields: [
    { name: "heading", type: "text", localized: true },
    {
      name: "items",
      type: "array",
      minRows: 1,
      fields: [
        {
          type: "row",
          fields: [
            { name: "name", type: "text", required: true, admin: { width: "50%" } },
            { name: "href", type: "text", admin: { width: "50%" } },
          ],
        },
        { name: "logo", type: "upload", relationTo: "media", admin: { description: { en: "Without a logo the name is shown.", de: "Ohne Logo wird der Name angezeigt." } } },
      ],
    },
  ],
};

export const CardsBlock: Block = {
  slug: "cards",
  ...thumb("cards"),
  labels: { singular: { en: "Cards with image", de: "Karten mit Bild" }, plural: { en: "Cards", de: "Karten" } },
  admin: { group: G.layout },
  fields: [
    { name: "heading", type: "text", localized: true },
    { name: "intro", type: "textarea", localized: true },
    {
      name: "items",
      type: "array",
      minRows: 1,
      fields: [
        { name: "title", type: "text", localized: true, required: true },
        { name: "body", type: "textarea", localized: true },
        { name: "image", type: "upload", relationTo: "media" },
        { name: "href", type: "text" },
      ],
    },
  ],
};

export const EmbedBlock: Block = {
  slug: "embed",
  ...thumb("embed"),
  labels: { singular: { en: "Video (YouTube, Vimeo)", de: "Video (YouTube, Vimeo)" }, plural: { en: "Videos", de: "Videos" } },
  admin: { group: G.layout },
  fields: [
    { name: "heading", type: "text", localized: true },
    {
      name: "url",
      type: "text",
      required: true,
      validate: (v: unknown) => (typeof v === "string" && /(youtube\.com|youtu\.be|vimeo\.com)\//.test(v) ? true : "Please paste a YouTube or Vimeo link."),
      admin: { description: { en: "The video only loads after a visitor clicks play (privacy).", de: "Das Video lädt erst, wenn Besucher:innen auf Play klicken (Datenschutz)." } },
    },
    { name: "title", type: "text", localized: true, required: true, admin: { description: { en: "What the video is about (for screen readers)", de: "Worum es im Video geht (für Screenreader)" } } },
    { name: "caption", type: "text", localized: true },
  ],
};

export const EventsBlock: Block = {
  slug: "events",
  ...thumb("events"),
  labels: { singular: { en: "Upcoming events", de: "Kommende Veranstaltungen" }, plural: { en: "Event lists", de: "Veranstaltungslisten" } },
  admin: { group: G.lists },
  fields: [
    { name: "heading", type: "text", localized: true, required: true },
    {
      type: "row",
      fields: [
        {
          name: "kind",
          type: "select",
          admin: { width: "50%" },
          options: [
            { label: { en: "Organised by GASB", de: "Von der GASB organisiert" }, value: "gasb" },
            { label: { en: "With partners", de: "Mit Partnern" }, value: "partner" },
            { label: { en: "Community", de: "Community" }, value: "community" },
          ],
        },
        { name: "limit", type: "number", defaultValue: 4, min: 1, max: 12, admin: { width: "50%" } },
      ],
    },
  ],
};

export const ContactBlock: Block = {
  slug: "contact",
  ...thumb("contact"),
  labels: { singular: { en: "Contact channels", de: "Kontaktwege" }, plural: { en: "Contact channels", de: "Kontaktwege" } },
  admin: { group: G.layout },
  fields: [
    { name: "heading", type: "text", localized: true },
    { name: "intro", type: "textarea", localized: true },
    {
      name: "items",
      type: "array",
      minRows: 1,
      fields: [
        {
          type: "row",
          fields: [
            {
              name: "channel",
              type: "select",
              required: true,
              admin: { width: "30%" },
              options: ["email", "slack", "linkedin", "instagram", "bluesky", "website", "phone"].map((v) => ({ label: v, value: v })),
            },
            { name: "label", type: "text", localized: true, required: true, admin: { width: "70%", description: { en: "e.g. “Questions about membership”", de: "z. B. „Fragen zur Mitgliedschaft“" } } },
          ],
        },
        {
          type: "row",
          fields: [
            { name: "value", type: "text", required: true, admin: { width: "50%", description: { en: "Shown text, e.g. hr@ga-sb.de", de: "Angezeigter Text, z. B. hr@ga-sb.de" } } },
            { name: "href", type: "text", required: true, admin: { width: "50%", description: { en: "mailto:…, https://… or tel:…", de: "mailto:…, https://… oder tel:…" } } },
          ],
        },
      ],
    },
  ],
};

for (const b of [RichTextBlock, FeaturesBlock, FormatsBlock, CtaBlock, FaqBlock, QuoteBlock]) b.admin = { ...b.admin, group: G.text };
for (const b of [PositionsBlock, PostListBlock]) b.admin = { ...b.admin, group: G.lists };

export const pageBlocks = [
  HeroBlock,
  RichTextBlock,
  SplitBlock,
  StatsBlock,
  StepsBlock,
  CardsBlock,
  FeaturesBlock,
  FormatsBlock,
  LogosBlock,
  EmbedBlock,
  QuoteBlock,
  FaqBlock,
  ContactBlock,
  CtaBlock,
  PeopleBlock,
  EventsBlock,
  PostListBlock,
  PositionsBlock,
];
