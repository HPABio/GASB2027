/** Link from the admin panel to the page on the public website. */
export function previewUrl(path: string, locale?: string) {
  const base = (process.env.WEB_URL ?? "http://localhost:4321").replace(/\/$/, "");
  return `${base}${locale === "de" ? "/de" : ""}${path}`;
}
