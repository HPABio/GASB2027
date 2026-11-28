import * as React from "react";
import { cn } from "@/lib/utils";
import { ModuleFrame, PartGlyph, type Lang } from "./shared";
import { RotateCcw, X } from "lucide-react";

type Kind = "promoter" | "rbs" | "cds" | "terminator";
type Part = { id: string; kind: Kind; strength?: number; label: { en: string; de: string } };

const PALETTE: Part[] = [
  { id: "p-weak", kind: "promoter", strength: 0.25, label: { en: "Weak promoter", de: "Schwacher Promotor" } },
  { id: "p-strong", kind: "promoter", strength: 1, label: { en: "Strong promoter", de: "Starker Promotor" } },
  { id: "rbs-weak", kind: "rbs", strength: 0.3, label: { en: "Weak RBS", de: "Schwache RBS" } },
  { id: "rbs-strong", kind: "rbs", strength: 1, label: { en: "Strong RBS", de: "Starke RBS" } },
  { id: "cds-gfp", kind: "cds", label: { en: "Coding sequence: glowing protein", de: "Codierende Sequenz: Leuchtprotein" } },
  { id: "term", kind: "terminator", label: { en: "Terminator", de: "Terminator" } },
];
const ORDER: Kind[] = ["promoter", "rbs", "cds", "terminator"];
const SLOTS = 4;

const T = {
  title: { en: "Build a gene", de: "Baue ein Gen" },
  hint: { en: "Click parts to add them in order", de: "Klicke Bausteine an, um sie der Reihe nach einzufügen" },
  palette: { en: "Parts", de: "Bausteine" },
  construct: { en: "Your construct", de: "Dein Konstrukt" },
  empty: { en: "empty", de: "leer" },
  remove: { en: "Remove", de: "Entfernen" },
  reset: { en: "Start again", de: "Neu beginnen" },
  output: { en: "Protein output", de: "Proteinmenge" },
  cell: { en: "Cell", de: "Zelle" },
  msgEmpty: { en: "Add a promoter first: without an on-switch, nothing is read.", de: "Füge zuerst einen Promotor hinzu: Ohne Einschalter wird nichts abgelesen." },
  msgOrder: {
    en: "The parts are in the wrong order. The cell reads DNA in one direction: promoter, RBS, coding sequence, terminator.",
    de: "Die Bausteine sind in der falschen Reihenfolge. Die Zelle liest DNA in eine Richtung: Promotor, RBS, codierende Sequenz, Terminator.",
  },
  msgIncomplete: { en: "Keep going: a working gene needs all four kinds of part.", de: "Weiter so: Ein funktionierendes Gen braucht alle vier Arten von Bausteinen." },
  msgNoTerm: {
    en: "It works, but without a terminator the RNA copy runs on into neighbouring DNA. Output becomes unreliable.",
    de: "Es funktioniert, aber ohne Terminator läuft die RNA-Kopie in benachbarte DNA weiter. Die Menge wird unzuverlässig.",
  },
  msgOk: { en: "The cell makes the glowing protein. Try other promoter and RBS strengths.", de: "Die Zelle stellt das Leuchtprotein her. Probiere andere Stärken für Promotor und RBS." },
};

export default function PartsBuilder({ lang }: { lang: Lang }) {
  const [slots, setSlots] = React.useState<(Part | null)[]>(Array(SLOTS).fill(null));
  const place = (p: Part) =>
    setSlots((s) => {
      const i = s.findIndex((x) => x === null);
      if (i === -1) return s;
      const next = [...s];
      next[i] = p;
      return next;
    });
  const remove = (i: number) => setSlots((s) => s.map((x, j) => (j === i ? null : x)));

  const placed = slots.filter(Boolean) as Part[];
  const kinds = placed.map((p) => p.kind);
  const inOrder = kinds.every((k, i) => i === 0 || ORDER.indexOf(k) > ORDER.indexOf(kinds[i - 1]!));
  const has = (k: Kind) => kinds.includes(k);
  const promoter = placed.find((p) => p.kind === "promoter");
  const rbs = placed.find((p) => p.kind === "rbs");

  let level = 0;
  let msg = T.msgEmpty[lang];
  let tone: "neutral" | "warn" | "ok" = "neutral";
  if (!placed.length) msg = T.msgEmpty[lang];
  else if (!inOrder) {
    msg = T.msgOrder[lang];
    tone = "warn";
  } else if (has("promoter") && has("rbs") && has("cds")) {
    level = (promoter!.strength ?? 0) * (rbs!.strength ?? 0);
    if (!has("terminator")) {
      level *= 0.55;
      msg = T.msgNoTerm[lang];
      tone = "warn";
    } else {
      msg = T.msgOk[lang];
      tone = "ok";
    }
  } else msg = has("promoter") ? T.msgIncomplete[lang] : T.msgEmpty[lang];

  return (
    <ModuleFrame title={T.title[lang]} hint={T.hint[lang]} lang={lang}>
      <div className="grid gap-6 lg:grid-cols-[1fr_15rem]">
        <div>
          <h4 className="text-sm font-semibold text-muted-foreground">{T.palette[lang]}</h4>
          <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {PALETTE.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => place(p)}
                  disabled={!slots.includes(null)}
                  className="flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-sm font-medium hover:border-primary hover:bg-accent/50 disabled:opacity-50"
                >
                  <PartGlyph kind={p.kind} className="size-9 shrink-0 text-primary" />
                  <span className="leading-tight">{p.label[lang]}</span>
                </button>
              </li>
            ))}
          </ul>

          <h4 className="mt-6 text-sm font-semibold text-muted-foreground">{T.construct[lang]}</h4>
          <ol className="mt-2 grid grid-cols-4 gap-2" aria-live="polite">
            {slots.map((p, i) => (
              <li key={i} className={cn("relative flex min-h-24 flex-col items-center justify-center rounded-lg border-2 border-dashed p-2 text-center", p && "border-solid border-primary/40 bg-accent/40")}>
                {p ? (
                  <>
                    <PartGlyph kind={p.kind} className="size-12 text-primary" title={p.label[lang]} />
                    <span className="mt-1 text-xs leading-tight font-medium">{p.label[lang]}</span>
                    <button type="button" onClick={() => remove(i)} className="absolute top-1 right-1 inline-flex size-6 items-center justify-center rounded hover:bg-background" aria-label={`${T.remove[lang]}: ${p.label[lang]}`}>
                      <X className="size-3.5" />
                    </button>
                  </>
                ) : (
                  <span className="text-xs text-muted-foreground">
                    {i + 1}. {T.empty[lang]}
                  </span>
                )}
              </li>
            ))}
          </ol>
          <button type="button" onClick={() => setSlots(Array(SLOTS).fill(null))} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground">
            <RotateCcw className="size-3.5" />
            {T.reset[lang]}
          </button>
        </div>

        <div className="flex flex-col items-center gap-4 rounded-xl bg-strong p-5 text-strong-foreground">
          <span className="text-sm text-white/70">{T.cell[lang]}</span>
          <div className="relative flex h-28 w-44 items-center justify-center rounded-[48%] border-2 border-white/30 transition-[background-color,box-shadow] duration-500" style={{ backgroundColor: `rgba(110, 231, 150, ${0.06 + level * 0.7})`, boxShadow: level ? `0 0 ${12 + level * 40}px rgba(110,231,150,${0.25 + level * 0.5})` : "none" }}>
            <span className="h-6 w-16 rounded-full border border-white/25" aria-hidden="true" />
          </div>
          <div className="w-full">
            <div className="flex justify-between text-sm">
              <span className="text-white/70">{T.output[lang]}</span>
              <span className="tabular-nums font-semibold">{Math.round(level * 100)}%</span>
            </div>
            <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-white/15" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(level * 100)} aria-label={T.output[lang]}>
              <div className="h-full rounded-full bg-[#6ee796] transition-[width] duration-500" style={{ width: `${level * 100}%` }} />
            </div>
          </div>
        </div>
      </div>
      <p role="status" className={cn("mt-5 rounded-lg px-4 py-3 text-[0.98rem]", tone === "ok" ? "bg-[#e9f8ef] text-[#14532d] dark:bg-[#123322] dark:text-[#bff0d0]" : tone === "warn" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground")}>
        {msg}
      </p>
    </ModuleFrame>
  );
}
