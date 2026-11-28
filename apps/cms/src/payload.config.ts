import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildConfig, type DatabaseAdapterResult } from "payload";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { seoPlugin } from "@payloadcms/plugin-seo";
import sharp from "sharp";
import { en } from "@payloadcms/translations/languages/en";
import { de } from "@payloadcms/translations/languages/de";

import { Users } from "./collections/Users";
import { Media } from "./collections/Media";
import { Pages } from "./collections/Pages";
import { Posts } from "./collections/Posts";
import { Categories } from "./collections/Categories";
import { Events } from "./collections/Events";
import { Conferences } from "./collections/Conferences";
import { People } from "./collections/People";
import { Labs } from "./collections/Labs";
import { Programs } from "./collections/Programs";
import { Partners } from "./collections/Partners";
import { Jobs } from "./collections/Jobs";
import { ContactMessages } from "./collections/ContactMessages";
import { GuideChapters, Glossary, Milestones, Applications, Faqs, Quiz } from "./collections/Guide";
import { Redirects } from "./collections/Redirects";
import { Settings, Home, Membership } from "./globals";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const databaseUri = process.env.DATABASE_URI || `file:${path.resolve(dirname, "../gasb.db")}`;
const webUrl = process.env.WEB_URL ?? "http://localhost:4321";
const serverURL = process.env.PAYLOAD_PUBLIC_SERVER_URL ?? "http://localhost:3001";

/** SQLite for local work and small deployments, Postgres when DATABASE_URI points to one. */
function database(): DatabaseAdapterResult {
  if (/^postgres(ql)?:\/\//.test(databaseUri)) return postgresAdapter({ pool: { connectionString: databaseUri } });
  return sqliteAdapter({ client: { url: databaseUri, authToken: process.env.DATABASE_AUTH_TOKEN } });
}

export default buildConfig({
  serverURL,
  secret: process.env.PAYLOAD_SECRET || (process.env.NODE_ENV === "production" ? "" : "dev-only-secret-change-me"),
  db: database(),
  editor: lexicalEditor(),
  sharp,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: " – GASB CMS", icons: [{ rel: "icon", type: "image/svg+xml", url: "/gasb-mark.svg" }] },
    components: {
      graphics: { Logo: "/components/Brand#Logo", Icon: "/components/Brand#Icon" },
      beforeDashboard: ["/components/Welcome#Welcome"],
    },
    dateFormat: "d MMM yyyy",
  },
  i18n: { supportedLanguages: { en, de }, fallbackLanguage: "en" },
  localization: {
    locales: [
      { code: "en", label: "English" },
      { code: "de", label: "Deutsch" },
    ],
    defaultLocale: "en",
    fallback: true,
  },
  collections: [Pages, Posts, Categories, Events, Conferences, People, Labs, Programs, Partners, GuideChapters, Glossary, Milestones, Applications, Faqs, Quiz, Jobs, ContactMessages, Media, Redirects, Users],
  globals: [Settings, Home, Membership],
  cors: [webUrl, serverURL],
  csrf: [webUrl, serverURL],
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  graphQL: { disable: false },
  plugins: [
    seoPlugin({
      collections: ["pages", "posts", "events", "guide-chapters"],
      uploadsCollection: "media",
      tabbedUI: false,
      generateTitle: ({ doc }) => `${(doc as { title?: string }).title ?? ""} – GASB`,
      generateURL: ({ doc, collectionSlug }) => `${webUrl}/${collectionSlug === "posts" ? "news" : collectionSlug}/${(doc as { slug?: string }).slug ?? ""}/`,
    }),
  ],
});
