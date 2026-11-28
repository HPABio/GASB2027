import * as React from "react";
import { ModuleFrame, Chip, type Lang } from "./shared";

/** Paraphrased (not quoted) summaries of how institutions define the field. */
const LENSES = [
  {
    id: "gasb",
    who: { en: "GASB (this guide)", de: "GASB (dieser Leitfaden)" },
    year: "2026",
    text: { en: "Designing and building new biological parts, circuits or whole organisms by applying engineering principles to living systems.", de: "Neue biologische Bausteine, Schaltkreise oder ganze Organismen entwerfen und bauen, indem man ingenieurwissenschaftliche Prinzipien auf lebende Systeme anwendet." },
    stresses: { en: ["design", "engineering principles", "from parts to organisms"], de: ["Entwurf", "Ingenieursprinzipien", "vom Baustein zum Organismus"] },
  },
  {
    id: "eu",
    who: { en: "EU scientific committees", de: "Wissenschaftliche Ausschüsse der EU" },
    year: "2014",
    text: { en: "Applying science, technology and engineering to speed up the design, manufacture or modification of genetic material in living organisms.", de: "Wissenschaft, Technik und Ingenieurwesen anwenden, um Entwurf, Herstellung oder Veränderung von Erbmaterial in lebenden Organismen zu beschleunigen." },
    stresses: { en: ["genetic material", "speed", "living organisms"], de: ["Erbmaterial", "Beschleunigung", "lebende Organismen"] },
  },
  {
    id: "cbd",
    who: { en: "UN Convention on Biological Diversity", de: "UN-Biodiversitätskonvention" },
    year: "2015",
    text: { en: "A further development of modern biotechnology that combines science, technology and engineering to understand, design, redesign, make or modify genetic material, organisms and whole biological systems.", de: "Eine Weiterentwicklung der modernen Biotechnologie, die Wissenschaft, Technik und Ingenieurwesen verbindet, um Erbmaterial, Organismen und ganze biologische Systeme zu verstehen, zu entwerfen, umzugestalten, herzustellen oder zu verändern." },
    stresses: { en: ["continuity with biotechnology", "redesign", "whole systems"], de: ["Kontinuität zur Biotechnologie", "Umgestaltung", "ganze Systeme"] },
  },
  {
    id: "ebrc",
    who: { en: "EBRC (US research consortium)", de: "EBRC (US-Forschungskonsortium)" },
    year: "since 2016",
    text: { en: "Making biology easier to engineer, by bringing together biology, chemistry, computer science and engineering.", de: "Biologie leichter konstruierbar machen, indem Biologie, Chemie, Informatik und Ingenieurwesen zusammenkommen." },
    stresses: { en: ["ease of engineering", "interdisciplinarity"], de: ["leichter konstruieren", "Interdisziplinarität"] },
  },
  {
    id: "uk",
    who: { en: "UK National Vision for Engineering Biology", de: "Britische Strategie für Engineering Biology" },
    year: "2023",
    text: { en: "Designing, scaling up and commercialising products and services based on biology.", de: "Produkte und Dienstleistungen auf Basis von Biologie entwerfen, hochskalieren und vermarkten." },
    stresses: { en: ["products", "scale-up", "economy"], de: ["Produkte", "Skalierung", "Wirtschaft"] },
  },
];

const T = {
  title: { en: "One field, five definitions", de: "Ein Feld, fünf Definitionen" },
  hint: { en: "Compare the lenses", de: "Vergleiche die Blickwinkel" },
  stresses: { en: "What this definition stresses", de: "Was diese Definition betont" },
  note: { en: "Summaries in our own words; see the sources below for the original wording.", de: "Zusammenfassungen in eigenen Worten; den Originalwortlaut findest du in den Quellen unten." },
};

export default function Definitions({ lang }: { lang: Lang }) {
  const [id, setId] = React.useState("gasb");
  const lens = LENSES.find((l) => l.id === id)!;
  return (
    <ModuleFrame title={T.title[lang]} hint={T.hint[lang]} lang={lang}>
      <div className="flex flex-wrap gap-2" role="group">
        {LENSES.map((l) => (
          <Chip key={l.id} pressed={l.id === id} onClick={() => setId(l.id)}>
            {l.who[lang].split(" (")[0]}
          </Chip>
        ))}
      </div>
      <figure className="mt-6 border-l-2 border-primary pl-5" aria-live="polite">
        <blockquote className="text-xl leading-snug font-light sm:text-2xl">{lens.text[lang]}</blockquote>
        <figcaption className="mt-3 text-sm text-muted-foreground">
          {lens.who[lang]}, {lens.year.replace("since", lang === "de" ? "seit" : "since")}
        </figcaption>
      </figure>
      <h4 className="mt-6 text-sm font-semibold text-muted-foreground">{T.stresses[lang]}</h4>
      <ul className="mt-2 flex flex-wrap gap-2">
        {lens.stresses[lang].map((s) => (
          <li key={s} className="rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground">
            {s}
          </li>
        ))}
      </ul>
      <p className="mt-5 text-xs text-muted-foreground">{T.note[lang]}</p>
    </ModuleFrame>
  );
}
