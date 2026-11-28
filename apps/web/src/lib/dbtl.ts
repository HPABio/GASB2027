import type { Locale } from "@/i18n";
export const dbtlSteps: Record<Locale, { name: string; short: string }[]> = {
  en: [
    { name: "Design", short: "Plan the genetic parts on a computer" },
    { name: "Build", short: "Synthesise and assemble the DNA" },
    { name: "Test", short: "Measure what the cells actually do" },
    { name: "Learn", short: "Use the data to improve the design" },
  ],
  de: [
    { name: "Entwerfen", short: "Genetische Bausteine am Computer planen" },
    { name: "Bauen", short: "DNA synthetisieren und zusammensetzen" },
    { name: "Testen", short: "Messen, was die Zellen wirklich tun" },
    { name: "Lernen", short: "Mit den Daten das Design verbessern" },
  ],
};
