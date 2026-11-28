import type { CollectionConfig } from "payload";
import { anyone, isStaff } from "../access";

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: { en: "Media file", de: "Mediendatei" }, plural: { en: "Media", de: "Medien" } },
  admin: { group: { en: "Content", de: "Inhalte" }, defaultColumns: ["filename", "alt", "updatedAt"] },
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  upload: {
    staticDir: "media",
    mimeTypes: ["image/*", "application/pdf"],
    formatOptions: { format: "webp", options: { quality: 82 } },
    imageSizes: [
      { name: "thumb", width: 480, formatOptions: { format: "webp", options: { quality: 80 } } },
      { name: "card", width: 960, formatOptions: { format: "webp", options: { quality: 80 } } },
      { name: "wide", width: 1600, formatOptions: { format: "webp", options: { quality: 82 } } },
    ],
    adminThumbnail: "thumb",
    focalPoint: true,
  },
  fields: [
    {
      name: "alt",
      type: "text",
      localized: true,
      admin: { description: { en: "Describe the image for people who cannot see it. Leave empty only for purely decorative images.", de: "Beschreibe das Bild für Menschen, die es nicht sehen können. Nur bei rein dekorativen Bildern leer lassen." } },
    },
    { name: "caption", type: "text", localized: true },
    { name: "credit", type: "text" },
  ],
};
