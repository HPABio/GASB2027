import * as React from "react";
import { ModuleFrame, type Lang } from "./shared";
import { ArrowLeft, RotateCcw, Scale } from "lucide-react";

type L = { en: string; de: string };
type Node = { q: L; options: { label: L; next: string }[] } | { result: L; detail: L; who: L };

/** A simplified decision tree. Status as of November 2026; not legal advice. */
const TREE: Record<string, Node> = {
  start: {
    q: { en: "What do you want to do with a genetically modified organism?", de: "Was möchtest du mit einem gentechnisch veränderten Organismus tun?" },
    options: [
      { label: { en: "Work with it in a lab or production plant", de: "Im Labor oder in einer Produktionsanlage damit arbeiten" }, next: "lab" },
      { label: { en: "Test it outdoors (field trial)", de: "Im Freiland testen (Freisetzung)" }, next: "release" },
      { label: { en: "Sell a product", de: "Ein Produkt verkaufen" }, next: "market" },
      { label: { en: "Ship it or its DNA abroad", de: "Ihn oder seine DNA ins Ausland schicken" }, next: "export" },
    ],
  },
  lab: {
    q: { en: "How risky is the work, by the current state of science?", de: "Wie riskant ist die Arbeit nach dem Stand der Wissenschaft?" },
    options: [
      { label: { en: "No risk (e.g. E. coli K-12 with a harmless gene)", de: "Kein Risiko (z. B. E. coli K-12 mit harmlosem Gen)" }, next: "s1" },
      { label: { en: "Low risk", de: "Geringes Risiko" }, next: "s2" },
      { label: { en: "Moderate or high risk", de: "Mäßiges oder hohes Risiko" }, next: "s34" },
    ],
  },
  s1: {
    result: { en: "Safety level S1: notification (Anzeige)", de: "Sicherheitsstufe S1: Anzeige" },
    detail: { en: "You notify the authority and may start immediately. A project leader and a biosafety officer with certified training are required.", de: "Du zeigst die Arbeiten bei der Behörde an und darfst sofort beginnen. Eine Projektleitung und Beauftragte für Biologische Sicherheit mit anerkannter Fortbildung sind Pflicht." },
    who: { en: "State (Land) authority; ZKBS advises on classification", de: "Landesbehörde; die ZKBS berät zur Einstufung" },
  },
  s2: {
    result: { en: "Safety level S2: registration (Anmeldung)", de: "Sicherheitsstufe S2: Anmeldung" },
    detail: { en: "You register the work; it may start 45 days after the authority receives the registration, unless the authority objects.", de: "Du meldest die Arbeiten an; sie dürfen 45 Tage nach Eingang beginnen, sofern die Behörde nicht widerspricht." },
    who: { en: "State (Land) authority; ZKBS advises on classification", de: "Landesbehörde; die ZKBS berät zur Einstufung" },
  },
  s34: {
    result: { en: "Safety level S3 or S4: permit (Genehmigung)", de: "Sicherheitsstufe S3 oder S4: Genehmigung" },
    detail: { en: "You need a permit before starting. The authority has a 90-day processing period. Facilities need stricter containment.", de: "Vor Beginn brauchst du eine Genehmigung. Die Behörde hat eine Bearbeitungsfrist von 90 Tagen. Die Anlage braucht strengere Schutzmaßnahmen." },
    who: { en: "State (Land) authority with advice from the ZKBS", de: "Landesbehörde mit Beratung durch die ZKBS" },
  },
  release: {
    q: { en: "What kind of organism is it?", de: "Um welche Art Organismus geht es?" },
    options: [
      { label: { en: "A plant edited with new genomic techniques (e.g. CRISPR)", de: "Eine mit neuen genomischen Techniken (z. B. CRISPR) veränderte Pflanze" }, next: "ngt" },
      { label: { en: "A microbe, animal or another GMO", de: "Eine Mikrobe, ein Tier oder ein anderer GVO" }, next: "gmoRelease" },
    ],
  },
  ngt: {
    q: { en: "When do you plan the trial?", de: "Wann ist der Versuch geplant?" },
    options: [
      { label: { en: "Before July 2028", de: "Vor Juli 2028" }, next: "ngtNow" },
      { label: { en: "From July 2028", de: "Ab Juli 2028" }, next: "ngtLater" },
    ],
  },
  ngtNow: {
    result: { en: "Still GMO rules: release permit", de: "Noch Gentechnikrecht: Freisetzungsgenehmigung" },
    detail: { en: "Until the new EU regulation applies, gene-edited plants are GMOs (EU Court of Justice, 2018). A field trial needs a release permit.", de: "Bis die neue EU-Verordnung gilt, sind genomeditierte Pflanzen GVO (EuGH, 2018). Ein Freilandversuch braucht eine Freisetzungsgenehmigung." },
    who: { en: "National authority (in Germany: BVL)", de: "Nationale Behörde (in Deutschland: BVL)" },
  },
  ngtLater: {
    result: { en: "NGT category 1 or 2 (Regulation (EU) 2026/1388)", de: "NGT-Kategorie 1 oder 2 (Verordnung (EU) 2026/1388)" },
    detail: { en: "Category 1 plants, with changes that could also arise by conventional breeding, are verified once and then treated like conventional plants. Category 2 plants stay under GMO rules. Herbicide-tolerant plants cannot be category 1. Germany's implementing rules are still open.", de: "Pflanzen der Kategorie 1, deren Veränderungen auch durch klassische Züchtung entstehen könnten, werden einmal überprüft und dann wie konventionelle Pflanzen behandelt. Pflanzen der Kategorie 2 bleiben im Gentechnikrecht. Herbizidtolerante Pflanzen können nicht Kategorie 1 sein. Die deutschen Umsetzungsregeln sind noch offen." },
    who: { en: "National authorities and the EU; details are being worked out", de: "Nationale Behörden und EU; Details werden ausgearbeitet" },
  },
  gmoRelease: {
    result: { en: "GMO release permit", de: "Freisetzungsgenehmigung für GVO" },
    detail: { en: "Releasing a GMO into the environment needs a permit based on a risk assessment. The EU's proposed Biotech Act could change rules for engineered microbes, but it is still being negotiated.", de: "Die Freisetzung eines GVO braucht eine Genehmigung auf Basis einer Risikobewertung. Der vorgeschlagene EU Biotech Act könnte Regeln für konstruierte Mikroben ändern, wird aber noch verhandelt." },
    who: { en: "National authority (in Germany: BVL), EU information procedure", de: "Nationale Behörde (in Deutschland: BVL), EU-Informationsverfahren" },
  },
  market: {
    q: { en: "Does the final product contain living GMOs or GMO material?", de: "Enthält das Endprodukt lebende GVO oder GVO-Material?" },
    options: [
      { label: { en: "Yes, or it is made from a GMO (e.g. food from a GM plant)", de: "Ja, oder es ist aus einem GVO hergestellt (z. B. Lebensmittel aus einer GV-Pflanze)" }, next: "marketGmo" },
      { label: { en: "No, it is a purified product made with a GMO (e.g. a protein from fermentation)", de: "Nein, es ist ein gereinigtes Produkt, hergestellt mit einem GVO (z. B. ein Protein aus Fermentation)" }, next: "marketPure" },
    ],
  },
  marketGmo: {
    result: { en: "EU authorisation and labelling", de: "EU-Zulassung und Kennzeichnung" },
    detail: { en: "GMOs and food or feed made from them need EU authorisation after a risk assessment, and they must be labelled and traceable. From 2028, food from NGT category-1 plants is exempt from GMO labelling.", de: "GVO und daraus hergestellte Lebens- oder Futtermittel brauchen nach einer Risikobewertung eine EU-Zulassung und müssen gekennzeichnet und rückverfolgbar sein. Ab 2028 sind Lebensmittel aus NGT-Pflanzen der Kategorie 1 von der Gentechnik-Kennzeichnung ausgenommen." },
    who: { en: "European Commission with EFSA's risk assessment", de: "EU-Kommission mit Risikobewertung der EFSA" },
  },
  marketPure: {
    result: { en: "Usually no GMO authorisation, but other approvals", de: "Meist keine Gentechnik-Zulassung, aber andere Zulassungen" },
    detail: { en: "If no GMO remains in the product, GMO rules usually do not apply to the product itself. Depending on use, other approvals can apply, such as novel food, food additive or medicine approval. Production still falls under the Genetic Engineering Act.", de: "Bleibt kein GVO im Produkt, gilt das Gentechnikrecht für das Produkt meist nicht. Je nach Verwendung können andere Zulassungen nötig sein, etwa als neuartiges Lebensmittel, Zusatzstoff oder Arzneimittel. Die Produktion selbst fällt weiter unter das Gentechnikgesetz." },
    who: { en: "Depends on the product (e.g. EFSA, EMA, national authorities)", de: "Abhängig vom Produkt (z. B. EFSA, EMA, nationale Behörden)" },
  },
  export: {
    result: { en: "Check export controls", de: "Exportkontrolle prüfen" },
    detail: { en: "Listed pathogens, toxins and genetic elements need an export licence under the EU Dual-Use Regulation (2021/821). Biological weapons are banned outright under the War Weapons Control Act.", de: "Gelistete Erreger, Toxine und genetische Elemente brauchen nach der EU-Dual-Use-Verordnung (2021/821) eine Ausfuhrgenehmigung. Biologische Waffen sind nach dem Kriegswaffenkontrollgesetz grundsätzlich verboten." },
    who: { en: "Federal Office for Economic Affairs and Export Control (BAFA)", de: "Bundesamt für Wirtschaft und Ausfuhrkontrolle (BAFA)" },
  },
};

const T = {
  title: { en: "Regulation pathfinder", de: "Regulierungs-Wegweiser" },
  hint: { en: "Status as of November 2026", de: "Stand: November 2026" },
  back: { en: "Back", de: "Zurück" },
  restart: { en: "Start again", de: "Neu beginnen" },
  who: { en: "Who is responsible", de: "Wer zuständig ist" },
  disclaimer: { en: "A simplified overview for orientation, not legal advice.", de: "Eine vereinfachte Übersicht zur Orientierung, keine Rechtsberatung." },
};

export default function RegulationFlow({ lang }: { lang: Lang }) {
  const [path, setPath] = React.useState<string[]>(["start"]);
  const node = TREE[path.at(-1)!]!;
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const go = (next: string) => setPath((p) => [...p, next]);
  React.useEffect(() => {
    if (path.length > 1) headingRef.current?.focus();
  }, [path]);

  return (
    <ModuleFrame title={T.title[lang]} hint={T.hint[lang]} lang={lang}>
      <ol className="mb-4 flex flex-wrap gap-1.5 text-xs text-muted-foreground" aria-label="Path">
        {path.map((id, i) => (
          <li key={i} className="rounded-full bg-muted px-2.5 py-1">
            {i + 1}
          </li>
        ))}
      </ol>
      {"q" in node ? (
        <div>
          <h4 ref={headingRef} tabIndex={-1} className="text-xl leading-snug font-semibold outline-none">
            {node.q[lang]}
          </h4>
          <ul className="mt-4 grid gap-2">
            {node.options.map((o) => (
              <li key={o.next}>
                <button type="button" onClick={() => go(o.next)} className="w-full rounded-lg border px-4 py-3 text-left font-medium hover:border-primary hover:bg-accent/50">
                  {o.label[lang]}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="rounded-xl border border-primary/40 bg-accent/50 p-5">
          <div className="flex items-start gap-3">
            <Scale className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
            <div>
              <h4 ref={headingRef} tabIndex={-1} className="text-xl leading-snug font-semibold outline-none">
                {node.result[lang]}
              </h4>
              <p className="mt-2 leading-relaxed">{node.detail[lang]}</p>
              <p className="mt-3 text-sm">
                <span className="font-semibold">{T.who[lang]}:</span> {node.who[lang]}
              </p>
            </div>
          </div>
        </div>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {path.length > 1 && (
          <button type="button" onClick={() => setPath((p) => p.slice(0, -1))} className="inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-sm font-semibold hover:border-foreground/40">
            <ArrowLeft className="size-4" />
            {T.back[lang]}
          </button>
        )}
        {path.length > 1 && (
          <button type="button" onClick={() => setPath(["start"])} className="inline-flex h-9 items-center gap-1.5 px-3 text-sm font-semibold text-muted-foreground hover:text-foreground">
            <RotateCcw className="size-3.5" />
            {T.restart[lang]}
          </button>
        )}
        <span className="ml-auto text-xs text-muted-foreground">{T.disclaimer[lang]}</span>
      </div>
    </ModuleFrame>
  );
}
