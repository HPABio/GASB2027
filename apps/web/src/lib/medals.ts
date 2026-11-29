import type { L, Person } from "@gasb/content/types";

/**
 * Medals for former steering committee members. They are derived from the offices a person held,
 * so they stay correct when editors add or change offices in the CMS (matching uses the English
 * office title). "serious" medals are struck in plum, "silly" ones are grown in a Petri dish.
 */
export type MedalKind = "serious" | "silly";
export type MedalId =
  | "founder"
  | "chair"
  | "treasurer"
  | "veteran"
  | "polymath"
  | "multiplex"
  | "upregulated"
  | "promoter"
  | "biosafety"
  | "insilico"
  | "minutes";

export type Medal = { id: MedalId; kind: MedalKind; name: L; description: L };

export const MEDALS: Medal[] = [
  { id: "founder", kind: "serious", name: { en: "Founding member", de: "Gründungsmitglied" }, description: { en: "On the first steering committee in 2017", de: "Im ersten Steering Committee 2017" } },
  { id: "chair", kind: "serious", name: { en: "Head of Steering", de: "Vorsitz" }, description: { en: "Led the steering committee", de: "Hat das Steering Committee geleitet" } },
  { id: "treasurer", kind: "serious", name: { en: "Keeper of the books", de: "Hüter:in der Kasse" }, description: { en: "Served as treasurer or chief financial officer", de: "War Kassenwart:in oder im Finanzvorstand" } },
  { id: "veteran", kind: "serious", name: { en: "Long service", de: "Langer Atem" }, description: { en: "On the committee for four years or more", de: "Vier Jahre oder länger im Vorstand" } },
  { id: "polymath", kind: "serious", name: { en: "Many hats", de: "Viele Hüte" }, description: { en: "Held three or more different offices", de: "Drei oder mehr verschiedene Ämter" } },
  { id: "multiplex", kind: "silly", name: { en: "Multiplexed", de: "Gemultiplext" }, description: { en: "Ran two offices in the same year, like a multiplex PCR", de: "Zwei Ämter im selben Jahr, wie eine Multiplex-PCR" } },
  { id: "upregulated", kind: "silly", name: { en: "Upregulated", de: "Hochreguliert" }, description: { en: "Went from vice head to head of steering", de: "Vom stellvertretenden Vorsitz zum Vorsitz" } },
  { id: "promoter", kind: "silly", name: { en: "Strong promoter", de: "Starker Promotor" }, description: { en: "Drove expression of GASB in public relations", de: "Hat die Expression der GASB in der Öffentlichkeitsarbeit angetrieben" } },
  { id: "biosafety", kind: "silly", name: { en: "Biosafety level: approved", de: "Sicherheitsstufe: bestanden" }, description: { en: "Kept an eye on ethics and biosecurity", de: "Hatte Ethik und Biosicherheit im Blick" } },
  { id: "insilico", kind: "silly", name: { en: "In silico", de: "In silico" }, description: { en: "Kept the servers and the website alive", de: "Hat Server und Website am Leben gehalten" } },
  { id: "minutes", kind: "silly", name: { en: "Took all the minutes", de: "Alle Protokolle geschrieben" }, description: { en: "Served as secretary of the committee", de: "War Schriftführer:in des Vorstands" } },
];

const has = (p: Person, re: RegExp) => (p.offices ?? []).some((o) => re.test(o.title.en));
const yearsOf = (o: { from: number; to: number }) => Array.from({ length: o.to - o.from + 1 }, (_, i) => o.from + i);

export function medalsFor(p: Person): MedalId[] {
  const offices = p.offices ?? [];
  const regular = offices.filter((o) => !/Founding/i.test(o.title.en));
  const years = new Set(offices.flatMap(yearsOf));
  const perYear = new Map<number, number>();
  for (const o of regular) for (const y of yearsOf(o)) perYear.set(y, (perYear.get(y) ?? 0) + 1);
  const vice = regular.filter((o) => /^Vice Head/i.test(o.title.en));
  const head = regular.filter((o) => /^Head of Steering/i.test(o.title.en));

  const ids: MedalId[] = [];
  if (has(p, /Founding/i)) ids.push("founder");
  if (head.length) ids.push("chair");
  if (has(p, /Treasurer|Chief Financial/i)) ids.push("treasurer");
  if (years.size >= 4) ids.push("veteran");
  if (new Set(regular.map((o) => o.title.en.replace(/\s*\(.*\)$/, ""))).size >= 3) ids.push("polymath");
  if ([...perYear.values()].some((n) => n >= 2)) ids.push("multiplex");
  if (vice.some((v) => head.some((h) => h.from > v.from))) ids.push("upregulated");
  if (has(p, /Public Relations|Outreach/i)) ids.push("promoter");
  if (has(p, /Ethics|Biosecurity/i)) ids.push("biosafety");
  if (has(p, /IT Officer|Website/i)) ids.push("insilico");
  if (has(p, /Secretary/i)) ids.push("minutes");
  return ids;
}

export const medalById = Object.fromEntries(MEDALS.map((m) => [m.id, m])) as Record<MedalId, Medal>;
