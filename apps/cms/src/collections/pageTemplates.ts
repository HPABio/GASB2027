import type { CollectionBeforeChangeHook, Field } from "payload";

/**
 * Page templates: when an editor creates a page and picks a template, the page starts with a
 * sensible sequence of blocks filled with placeholder text. Everything stays editable.
 */

const para = (text: string) => ({
  root: {
    type: "root",
    format: "",
    indent: 0,
    version: 1,
    direction: "ltr",
    children: [{ type: "paragraph", format: "", indent: 0, version: 1, direction: "ltr", textFormat: 0, children: [{ type: "text", text, format: 0, detail: 0, mode: "normal", style: "", version: 1 }] }],
  },
});

const TEMPLATES = {
  project: () => [
    { blockType: "hero", heading: "Project name", body: "One or two sentences: what the project does and who it is for.", primary: { label: "Get involved", href: "/contact/" } },
    {
      blockType: "split",
      heading: "What we do",
      rows: [
        { title: "The problem", body: "Describe the gap or question the project responds to." },
        { title: "Our approach", body: "Describe what the team builds, organises or writes." },
      ],
    },
    {
      blockType: "steps",
      heading: "Timeline",
      items: [
        { title: "Kick-off", when: "Month year", body: "What happened or will happen." },
        { title: "First results", when: "Month year" },
        { title: "Next steps", when: "Month year" },
      ],
    },
    { blockType: "people", heading: "The team" },
    { blockType: "cta", heading: "Want to help?", body: "Active members can join any project team.", primary: { label: "Get active", href: "/membership/#active" } },
  ],
  event: () => [
    { blockType: "hero", heading: "Event name", body: "Date, place and one sentence on what to expect.", primary: { label: "Register", href: "https://" } },
    { blockType: "richText", body: para("About the event: audience, format and topics.") },
    {
      blockType: "steps",
      heading: "Programme",
      items: [
        { title: "Welcome", when: "09:00" },
        { title: "Talks", when: "10:00" },
        { title: "Networking", when: "17:00" },
      ],
    },
    { blockType: "people", heading: "Speakers" },
    { blockType: "logos", heading: "Partners and sponsors", items: [{ name: "Partner name" }] },
    { blockType: "faq", heading: "Practical information", items: [{ q: "How do I get there?", a: para("Directions, accessibility and accommodation.") }] },
    { blockType: "cta", heading: "Save your place", primary: { label: "Register", href: "https://" } },
  ],
  statement: () => [
    { blockType: "hero", heading: "Title of the statement", body: "The position in one or two sentences." },
    { blockType: "richText", body: para("Background and argument. Link your sources.") },
    { blockType: "quote", quote: "A short, quotable sentence.", author: "Name", role: "Role at GASB" },
    { blockType: "cards", heading: "Read more", items: [{ title: "Full statement (PDF)", href: "/files/" }] },
    { blockType: "contact", heading: "Press and questions", items: [{ channel: "email", label: "Steering committee", value: "steering@ga-sb.de", href: "mailto:steering@ga-sb.de" }] },
  ],
} as const;

export type TemplateId = keyof typeof TEMPLATES;

export const templateField: Field = {
  name: "template",
  type: "select",
  label: { en: "Start from a template", de: "Mit einer Vorlage beginnen" },
  options: [
    { label: { en: "Project page", de: "Projektseite" }, value: "project" },
    { label: { en: "Event page", de: "Veranstaltungsseite" }, value: "event" },
    { label: { en: "Statement / campaign", de: "Stellungnahme / Kampagne" }, value: "statement" },
  ],
  admin: {
    position: "sidebar",
    // only while creating; afterwards the blocks are the page
    condition: (data) => !data?.id,
    description: {
      en: "Fills an empty page with example blocks when you save it for the first time.",
      de: "Füllt eine leere Seite beim ersten Speichern mit Beispiel-Blöcken.",
    },
  },
};

export const applyTemplate: CollectionBeforeChangeHook = ({ data, operation }) => {
  const id = data?.template as TemplateId | undefined;
  if (operation === "create" && id && id in TEMPLATES && !(data.blocks?.length > 0)) {
    data.blocks = TEMPLATES[id]().map((b) => structuredClone(b));
  }
  return data;
};

export const templateIds = Object.keys(TEMPLATES) as TemplateId[];
export const templateBlocks = (id: TemplateId) => TEMPLATES[id]();
