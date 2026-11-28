import * as React from "react";
import { cn } from "@/lib/utils";
import { ModuleFrame, type Lang } from "./shared";

const SEQ = "ATGGCTAGCAAAGGAGAAGAACTTTTCACTGGAGTTGTCCCAATT";
const TOOLS = [
  {
    id: "read",
    name: { en: "Read", de: "Lesen" },
    since: { en: "1977: Sanger sequencing; today high-throughput sequencing", de: "1977: Sanger-Sequenzierung; heute Hochdurchsatz-Sequenzierung" },
    what: { en: "Sequencing reads the letters of a DNA molecule. It lets researchers check every engineered strain, letter by letter.", de: "Sequenzierung liest die Buchstaben eines DNA-Moleküls. So lässt sich jeder konstruierte Stamm Buchstabe für Buchstabe überprüfen." },
    fact: { en: "A human-sized genome: about $100 million in 2001, about $1,000 in 2022 (NHGRI).", de: "Ein Genom in Menschengröße: etwa 100 Millionen Dollar 2001, etwa 1.000 Dollar 2022 (NHGRI)." },
  },
  {
    id: "write",
    name: { en: "Write", de: "Schreiben" },
    since: { en: "2010: first cell controlled by a synthetic genome", de: "2010: erste Zelle mit synthetischem Genom" },
    what: { en: "DNA synthesis makes new DNA from chemical building blocks; assembly methods join fragments into genes, pathways or whole genomes.", de: "DNA-Synthese erzeugt neue DNA aus chemischen Bausteinen; Assemblierungsverfahren fügen Fragmente zu Genen, Stoffwechselwegen oder ganzen Genomen zusammen." },
    fact: { en: "2019: the whole E. coli genome (4 million letters) rewritten to use 61 instead of 64 codons.", de: "2019: das ganze E.-coli-Genom (4 Millionen Buchstaben) so umgeschrieben, dass es 61 statt 64 Codons nutzt." },
  },
  {
    id: "edit",
    name: { en: "Edit", de: "Editieren" },
    since: { en: "2012: CRISPR-Cas9 shown to be programmable", de: "2012: CRISPR-Cas9 als programmierbar gezeigt" },
    what: { en: "Genome editing changes DNA at a chosen position. Base and prime editors change single letters without cutting both strands.", de: "Genomeditierung verändert DNA an einer gewählten Stelle. Base und Prime Editoren ändern einzelne Buchstaben, ohne beide Stränge zu schneiden." },
    fact: { en: "2023: the first approved CRISPR-based therapy (Casgevy).", de: "2023: die erste zugelassene CRISPR-basierte Therapie (Casgevy)." },
  },
  {
    id: "evolve",
    name: { en: "Evolve", de: "Evolvieren" },
    since: { en: "1990s; Nobel Prize 2018 (Frances Arnold)", de: "1990er; Nobelpreis 2018 (Frances Arnold)" },
    what: { en: "Directed evolution makes thousands of variants of a protein, keeps the best performers and repeats: evolution on fast-forward, with a goal.", de: "Gerichtete Evolution erzeugt Tausende Varianten eines Proteins, behält die besten und wiederholt: Evolution im Zeitraffer, mit einem Ziel." },
    fact: { en: "Many industrial enzymes in detergents and food processing were improved this way.", de: "Viele Industrieenzyme in Waschmitteln und Lebensmittelverarbeitung wurden so verbessert." },
  },
  {
    id: "design",
    name: { en: "Design with AI", de: "Mit KI entwerfen" },
    since: { en: "2020/21: AlphaFold2; Nobel Prize 2024", de: "2020/21: AlphaFold2; Nobelpreis 2024" },
    what: { en: "AI predicts how proteins fold, generates new protein shapes to order and learns patterns across whole genomes.", de: "KI sagt voraus, wie Proteine sich falten, erzeugt neue Proteinformen nach Maß und erkennt Muster in ganzen Genomen." },
    fact: { en: "AlphaFold has been used by more than 2 million people in 190 countries (Nobel Committee, 2024).", de: "AlphaFold wurde von mehr als 2 Millionen Menschen in 190 Ländern genutzt (Nobelkomitee, 2024)." },
  },
];

const T = { title: { en: "Five drawers of the toolbox", de: "Fünf Schubladen des Werkzeugkastens" }, hint: { en: "Open a drawer", de: "Öffne eine Schublade" }, since: { en: "Since", de: "Seit" } };

function SeqVisual({ id }: { id: string }) {
  const letters = SEQ.split("");
  const editAt = 21;
  return (
    <div className="overflow-hidden rounded-lg bg-strong px-4 py-3 font-mono text-[0.95rem] tracking-[0.12em] text-white/80" aria-hidden="true">
      {letters.map((l, i) => {
        const edited = id === "edit" && i === editAt;
        const written = id === "write" && i < 30;
        const read = id === "read";
        const evolved = id === "evolve" && i % 7 === 3;
        const designed = id === "design" && i >= 12 && i < 33;
        return (
          <span
            key={i}
            className={cn(
              edited && "rounded bg-[#e2479a] px-0.5 text-white",
              written && "text-[#f2a3c9]",
              read && i % 3 === 0 && "text-white",
              evolved && "text-[#6ee796]",
              designed && "text-[#f2a3c9] underline decoration-white/40 underline-offset-4",
            )}
          >
            {edited ? "G" : l}
          </span>
        );
      })}
    </div>
  );
}

export default function Toolbox({ lang }: { lang: Lang }) {
  const [id, setId] = React.useState("read");
  const tool = TOOLS.find((x) => x.id === id)!;
  return (
    <ModuleFrame title={T.title[lang]} hint={T.hint[lang]} lang={lang}>
      <div role="tablist" aria-label={T.title[lang]} className="flex gap-1 overflow-x-auto border-b">
        {TOOLS.map((x) => (
          <button
            key={x.id}
            role="tab"
            id={`tool-${x.id}`}
            aria-selected={x.id === id}
            aria-controls="tool-panel"
            onClick={() => setId(x.id)}
            className={cn("-mb-px border-b-2 px-4 py-2.5 text-sm font-semibold whitespace-nowrap", x.id === id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            {x.name[lang]}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="tool-panel" aria-labelledby={`tool-${id}`} className="mt-5 grid gap-5 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-sm font-semibold text-muted-foreground">
            {T.since[lang]}: {tool.since[lang]}
          </p>
          <p className="mt-2 text-[1.05rem] leading-relaxed">{tool.what[lang]}</p>
          <p className="mt-3 rounded-lg bg-accent/60 px-4 py-3 text-[0.98rem] text-accent-foreground">{tool.fact[lang]}</p>
        </div>
        <SeqVisual id={id} />
      </div>
    </ModuleFrame>
  );
}
