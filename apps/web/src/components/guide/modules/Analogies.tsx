import * as React from "react";
import { cn } from "@/lib/utils";
import { ModuleFrame, type Lang } from "./shared";
import { Puzzle, Code2, Factory, CircuitBoard, Car } from "lucide-react";

const CARDS = [
  {
    icon: Puzzle,
    name: { en: "Lego bricks", de: "Legosteine" },
    right: { en: "Standard parts with defined connections make designs reusable and shareable.", de: "Standardbausteine mit festgelegten Verbindungen machen Entwürfe wiederverwendbar und teilbar." },
    breaks: { en: "Genetic parts are not independent: a part can behave differently next to another part or in another cell.", de: "Genetische Bausteine sind nicht unabhängig: Ein Baustein kann sich neben einem anderen oder in einer anderen Zelle anders verhalten." },
  },
  {
    icon: Code2,
    name: { en: "Computer code", de: "Computercode" },
    right: { en: "DNA is a sequence of symbols that a cell executes, and it can be written and edited.", de: "DNA ist eine Folge von Symbolen, die eine Zelle ausführt, und sie lässt sich schreiben und bearbeiten." },
    breaks: { en: "The “computer” changes too: cells mutate, evolve and react to their environment. The same code can run differently every time.", de: "Auch der „Computer“ verändert sich: Zellen mutieren, entwickeln sich und reagieren auf ihre Umgebung. Derselbe Code kann jedes Mal anders laufen." },
  },
  {
    icon: Factory,
    name: { en: "Cell factory", de: "Zellfabrik" },
    right: { en: "Engineered microbes turn cheap raw materials such as sugar into valuable products.", de: "Konstruierte Mikroben verwandeln günstige Rohstoffe wie Zucker in wertvolle Produkte." },
    breaks: { en: "A factory does not mind its job. A cell spends energy on its own survival, and producing a foreign molecule can slow it down.", de: "Einer Fabrik ist ihre Aufgabe egal. Eine Zelle braucht Energie für ihr eigenes Überleben, und ein fremdes Produkt kann sie ausbremsen." },
  },
  {
    icon: CircuitBoard,
    name: { en: "Electronic circuit", de: "Elektronischer Schaltkreis" },
    right: { en: "Genes can be wired into switches, oscillators and logic gates that process signals.", de: "Gene lassen sich zu Schaltern, Oszillatoren und Logikgattern verdrahten, die Signale verarbeiten." },
    breaks: { en: "There are no wires: all parts float in the same cell and share its resources, so circuits interfere with each other.", de: "Es gibt keine Drähte: Alle Teile schwimmen in derselben Zelle und teilen ihre Ressourcen, also stören sich Schaltkreise gegenseitig." },
  },
  {
    icon: Car,
    name: { en: "Chassis", de: "Chassis" },
    right: { en: "A well-known host cell provides the basic machinery, and engineers add new functions on top.", de: "Eine gut bekannte Wirtszelle liefert die Grundausstattung, und neue Funktionen werden daraufgesetzt." },
    breaks: { en: "Even the simplest cell is not fully understood: in the minimal cell JCVI-syn3.0, the function of 149 genes is unknown.", de: "Selbst die einfachste Zelle ist nicht vollständig verstanden: In der Minimalzelle JCVI-syn3.0 ist die Funktion von 149 Genen unbekannt." },
  },
];

const T = {
  title: { en: "Analogies and where they break", de: "Vergleiche und wo sie hinken" },
  hint: { en: "Flip each card", de: "Dreh jede Karte um" },
  right: { en: "What it gets right", de: "Was stimmt" },
  breaks: { en: "Where it breaks", de: "Wo es hinkt" },
  show: { en: "Show where it breaks", de: "Zeigen, wo es hinkt" },
  back: { en: "Back", de: "Zurück" },
};

export default function Analogies({ lang }: { lang: Lang }) {
  const [flipped, setFlipped] = React.useState<Record<number, boolean>>({});
  return (
    <ModuleFrame title={T.title[lang]} hint={T.hint[lang]} lang={lang}>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((c, i) => {
          const f = !!flipped[i];
          const Icon = c.icon;
          return (
            <li key={i} className={cn("flex flex-col rounded-xl border p-5 transition-colors duration-200", f ? "border-primary/50 bg-accent/60" : "bg-background")}>
              <div className="flex items-center gap-3">
                <Icon className="size-5 text-primary" aria-hidden />
                <h4 className="font-semibold">{c.name[lang]}</h4>
              </div>
              <p className="mt-3 text-sm font-semibold text-muted-foreground">{f ? T.breaks[lang] : T.right[lang]}</p>
              <p className="mt-1 flex-1 text-[0.98rem] leading-relaxed" aria-live="polite">
                {f ? c.breaks[lang] : c.right[lang]}
              </p>
              <button type="button" aria-pressed={f} onClick={() => setFlipped((s) => ({ ...s, [i]: !f }))} className="mt-4 self-start text-sm font-semibold text-primary underline-offset-4 hover:underline">
                {f ? T.back[lang] : T.show[lang]}
              </button>
            </li>
          );
        })}
      </ul>
    </ModuleFrame>
  );
}
