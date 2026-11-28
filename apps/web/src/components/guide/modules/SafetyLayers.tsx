import * as React from "react";
import { cn } from "@/lib/utils";
import { ModuleFrame, type Lang } from "./shared";

const LAYERS = [
  {
    name: { en: "Law and oversight", de: "Gesetz und Aufsicht" },
    text: { en: "The Genetic Engineering Act requires notification or a permit for every GMO lab. State authorities inspect; the ZKBS advises on classification.", de: "Das Gentechnikgesetz verlangt für jedes GVO-Labor eine Anzeige oder Genehmigung. Landesbehörden kontrollieren, die ZKBS berät zur Einstufung." },
  },
  {
    name: { en: "Facility and safety level", de: "Anlage und Sicherheitsstufe" },
    text: { en: "Labs are built for their safety level (S1–S4): from basic hygiene to airlocks, negative pressure and protective suits.", de: "Labore sind für ihre Sicherheitsstufe (S1–S4) ausgelegt: von einfacher Hygiene bis zu Schleusen, Unterdruck und Schutzanzügen." },
  },
  {
    name: { en: "Trained people", de: "Geschulte Menschen" },
    text: { en: "Project leaders and biosafety officers complete certified courses and refresh them at least every five years. Everyone is instructed before working.", de: "Projektleitungen und Beauftragte für Biologische Sicherheit absolvieren anerkannte Kurse und frischen sie mindestens alle fünf Jahre auf. Alle werden vor Arbeitsbeginn unterwiesen." },
  },
  {
    name: { en: "Safe organisms", de: "Sichere Organismen" },
    text: { en: "Most work uses weakened lab strains in the lowest risk group. Built-in safeguards such as nutrient dependence or kill switches can be added.", de: "Die meisten Arbeiten nutzen geschwächte Laborstämme der niedrigsten Risikogruppe. Eingebaute Schutzmechanismen wie Nährstoffabhängigkeit oder Kill-Switches kommen hinzu." },
  },
  {
    name: { en: "Screened raw material", de: "Geprüfter Rohstoff" },
    text: { en: "DNA suppliers screen orders for dangerous sequences and check who is ordering. Exports of sensitive material need a licence.", de: "DNA-Anbieter prüfen Bestellungen auf gefährliche Sequenzen und kontrollieren, wer bestellt. Die Ausfuhr sensibler Materialien braucht eine Genehmigung." },
  },
];
const T = {
  title: { en: "Layers of protection", de: "Schutzschichten" },
  hint: { en: "Select a layer; switch layers off to see what is left", de: "Wähle eine Schicht; schalte Schichten ab, um zu sehen, was bleibt" },
  active: { en: "{n} of {t} layers active", de: "{n} von {t} Schichten aktiv" },
  on: { en: "on", de: "an" },
  off: { en: "off", de: "aus" },
  all: { en: "An accident or misuse would have to get past every active layer. No single layer is perfect; together they are robust.", de: "Ein Unfall oder Missbrauch müsste jede aktive Schicht überwinden. Keine einzelne Schicht ist perfekt, zusammen sind sie robust." },
  few: { en: "With fewer layers, one failure can be enough. That is why the rules require several.", de: "Mit weniger Schichten kann ein einziger Fehler genügen. Deshalb verlangen die Regeln mehrere." },
};

export default function SafetyLayers({ lang }: { lang: Lang }) {
  const [active, setActive] = React.useState(LAYERS.map(() => true));
  const [sel, setSel] = React.useState(0);
  const n = active.filter(Boolean).length;
  return (
    <ModuleFrame title={T.title[lang]} hint={T.hint[lang]} lang={lang}>
      <div className="grid gap-6 md:grid-cols-[1fr_1fr]">
        <ol className="grid gap-2">
          {LAYERS.map((l, i) => (
            <li key={i} className="flex items-stretch gap-2">
              <button
                type="button"
                onClick={() => setSel(i)}
                aria-current={sel === i}
                className={cn(
                  "flex flex-1 items-center gap-3 rounded-lg border px-4 py-3 text-left font-semibold transition-[opacity,background-color] duration-200",
                  sel === i && "border-primary bg-accent/60",
                  !active[i] && "opacity-45",
                )}
                style={{ marginLeft: `${i * 10}px` }}
              >
                <span className="h-3 w-6 shrink-0 bg-primary" style={{ transform: "skewY(-13.5deg)", opacity: active[i] ? 1 - i * 0.12 : 0.25 }} aria-hidden />
                {l.name[lang]}
              </button>
              <button
                type="button"
                role="switch"
                aria-checked={active[i]}
                aria-label={`${l.name[lang]}: ${active[i] ? T.on[lang] : T.off[lang]}`}
                onClick={() => setActive((a) => a.map((v, j) => (j === i ? !v : v)))}
                className={cn("relative w-12 shrink-0 rounded-full border transition-colors", active[i] ? "bg-primary" : "bg-muted")}
              >
                <span className={cn("absolute top-1/2 size-4 -translate-y-1/2 rounded-full bg-white shadow transition-[left] duration-200", active[i] ? "left-[calc(100%-1.25rem)]" : "left-1")} />
              </button>
            </li>
          ))}
        </ol>
        <div>
          <h4 className="text-lg font-semibold">{LAYERS[sel]!.name[lang]}</h4>
          <p className="mt-2 text-[1.02rem] leading-relaxed" aria-live="polite">
            {LAYERS[sel]!.text[lang]}
          </p>
          <p className="mt-5 text-sm font-semibold text-muted-foreground">{T.active[lang].replace("{n}", String(n)).replace("{t}", String(LAYERS.length))}</p>
          <p className={cn("mt-2 rounded-lg px-4 py-3 text-[0.98rem]", n >= 4 ? "bg-accent/60 text-accent-foreground" : "bg-destructive/10 text-destructive")} role="status">
            {n >= 4 ? T.all[lang] : T.few[lang]}
          </p>
        </div>
      </div>
    </ModuleFrame>
  );
}
