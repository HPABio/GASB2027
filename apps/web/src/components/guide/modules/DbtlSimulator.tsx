import * as React from "react";
import { cn } from "@/lib/utils";
import { ModuleFrame, rng, type Lang } from "./shared";
import { Play, RotateCcw, FlaskConical, Bot } from "lucide-react";

/**
 * A toy model of design–build–test–learn. Each cycle builds N variants whose yields scatter
 * around the current best design; the Learn step moves the next designs towards what worked.
 * Numbers are illustrative, not real data, and the panel says so.
 */
const TARGET = 100;
const STEPS = [
  { en: "Design", de: "Entwerfen" },
  { en: "Build", de: "Bauen" },
  { en: "Test", de: "Testen" },
  { en: "Learn", de: "Lernen" },
];
const T = {
  title: { en: "Run the engineering cycle", de: "Fahre den Engineering-Kreislauf" },
  goal: { en: "Goal: a strain that makes 100 units of product", de: "Ziel: ein Stamm, der 100 Einheiten Produkt herstellt" },
  manual: { en: "Lab by hand: 4 variants per cycle", de: "Labor von Hand: 4 Varianten pro Zyklus" },
  foundry: { en: "Biofoundry: 96 variants per cycle", de: "Biofoundry: 96 Varianten pro Zyklus" },
  step: { en: "Next step", de: "Nächster Schritt" },
  cycle: { en: "Run a whole cycle", de: "Ganzen Zyklus fahren" },
  reset: { en: "Start over", de: "Neu starten" },
  best: { en: "Best so far", de: "Bisher bestes Ergebnis" },
  cycles: { en: "Cycles", de: "Zyklen" },
  built: { en: "Variants built", de: "Gebaute Varianten" },
  reached: { en: "Target reached after {n} cycles. Real projects often need several cycles too: the minimal cell JCVI-syn3.0 took three.", de: "Ziel nach {n} Zyklen erreicht. Echte Projekte brauchen oft auch mehrere: Die Minimalzelle JCVI-syn3.0 brauchte drei." },
  illustrative: { en: "Illustrative model, not real data.", de: "Anschauungsmodell, keine echten Daten." },
  phase: {
    en: [
      "Design: choose parts and predict how much the cell will make.",
      "Build: assemble the DNA and put it into cells.",
      "Test: measure what each variant actually produces.",
      "Learn: compare with the prediction and improve the next design.",
    ],
    de: [
      "Entwerfen: Bausteine wählen und vorhersagen, wie viel die Zelle herstellt.",
      "Bauen: DNA zusammensetzen und in Zellen einbringen.",
      "Testen: messen, was jede Variante tatsächlich produziert.",
      "Lernen: mit der Vorhersage vergleichen und den nächsten Entwurf verbessern.",
    ],
  },
};

type Cycle = { yields: number[]; best: number };
type State = { phase: number; cycles: Cycle[]; pending: number[] | null; seed: number; foundry: boolean };

const bestOf = (cycles: Cycle[]) => cycles.reduce((m, c) => Math.max(m, c.best), 12);

/** Pure state machine: each STEP moves one phase forward. */
function reducer(s: State, action: { type: "step" } | { type: "cycle" } | { type: "reset"; foundry?: boolean }): State {
  if (action.type === "reset") return { phase: 0, cycles: [], pending: null, seed: s.seed + 1, foundry: action.foundry ?? s.foundry };
  if (action.type === "cycle") {
    let next = reducer(s, { type: "step" });
    let guard = 0;
    while (next.phase !== 0 && guard++ < 4) next = reducer(next, { type: "step" });
    return next;
  }
  const best = bestOf(s.cycles);
  if (best >= TARGET) return s;
  const n = s.foundry ? 96 : 4;
  let { pending, cycles } = s;
  if (s.phase === 1) {
    // build: variants scatter around the current best; learning shifts the mean upwards
    const rand = rng(s.seed * 1000 + cycles.length);
    const centre = best * (1 + 0.08 * cycles.length) + 6;
    pending = Array.from({ length: n }, () => {
      const u = rand() + rand() + rand() - 1.5;
      return Math.max(1, Math.min(140, centre + u * (s.foundry ? 26 : 20)));
    });
  }
  if (s.phase === 2 && pending) {
    cycles = [...cycles, { yields: pending, best: Math.max(best, ...pending) }];
    pending = null;
  }
  return { ...s, phase: (s.phase + 1) % 4, pending, cycles };
}

export default function DbtlSimulator({ lang }: { lang: Lang }) {
  const [state, dispatch] = React.useReducer(reducer, { phase: 0, cycles: [], pending: null, seed: 7, foundry: false });
  const { phase, cycles, pending, foundry } = state;
  const n = foundry ? 96 : 4;
  const best = bestOf(cycles);
  const done = best >= TARGET;
  const step = () => dispatch({ type: "step" });
  const runCycle = () => dispatch({ type: "cycle" });
  const reset = () => dispatch({ type: "reset" });
  const setFoundry = (f: boolean) => dispatch({ type: "reset", foundry: f });

  const R = 64;
  return (
    <ModuleFrame title={T.title[lang]} hint={T.goal[lang]} lang={lang}>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Mode">
        {[false, true].map((f) => (
          <button
            key={String(f)}
            role="radio"
            aria-checked={foundry === f}
            onClick={() => setFoundry(f)}
            className={cn("inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold", foundry === f ? "border-foreground bg-foreground text-background" : "hover:border-foreground/40")}
          >
            {f ? <Bot className="size-4" /> : <FlaskConical className="size-4" />}
            {f ? T.foundry[lang] : T.manual[lang]}
          </button>
        ))}
      </div>

      <div className="mt-6 grid items-center gap-8 md:grid-cols-[14rem_1fr]">
        <div className="relative mx-auto size-56">
          <svg viewBox="-80 -80 160 160" className="size-full" aria-hidden="true">
            <circle r={R} fill="none" className="stroke-border" strokeWidth="14" />
            {STEPS.map((_, i) => {
              const a0 = -Math.PI / 2 + (i * Math.PI) / 2 + 0.06;
              const a1 = a0 + Math.PI / 2 - 0.12;
              const d = `M${R * Math.cos(a0)} ${R * Math.sin(a0)} A${R} ${R} 0 0 1 ${R * Math.cos(a1)} ${R * Math.sin(a1)}`;
              return <path key={i} d={d} fill="none" strokeWidth="14" strokeLinecap="butt" className={cn("transition-colors duration-300", i === phase ? "stroke-primary" : i < phase ? "stroke-primary/35" : "stroke-transparent")} />;
            })}
            {STEPS.map((s, i) => {
              const a = -Math.PI / 2 + (i * Math.PI) / 2 + Math.PI / 4;
              return (
                <text key={i} x={(R - 30) * Math.cos(a)} y={(R - 30) * Math.sin(a) + 4} textAnchor="middle" className={cn("text-[10px] font-semibold", i === phase ? "fill-primary" : "fill-muted-foreground")}>
                  {s[lang]}
                </text>
              );
            })}
            <text y="-2" textAnchor="middle" className="fill-foreground text-[22px] font-light tabular-nums">
              {Math.round(Math.min(best, 140))}
            </text>
            <text y="14" textAnchor="middle" className="fill-muted-foreground text-[8px]">
              / {TARGET}
            </text>
          </svg>
        </div>

        <div className="min-w-0">
          <p className="text-[1.02rem]" aria-live="polite">
            <strong className="text-primary">{STEPS[phase]![lang]}.</strong> {T.phase[lang][phase]!.split(": ")[1]}
          </p>
          {/* best yield per cycle, with the target as a dashed line */}
          <div className="relative mt-4 flex h-28 items-end gap-1.5 border-b border-l px-2" aria-label={T.best[lang]}>
            <div className="pointer-events-none absolute inset-x-0 border-t border-dashed border-primary/70" style={{ bottom: `${(TARGET / 140) * 100}%` }} aria-hidden="true" />
            {cycles.map((c, i) => (
              <div key={i} className="relative flex-1" style={{ height: `${(Math.min(c.best, 140) / 140) * 100}%` }} title={`${T.cycles[lang]} ${i + 1}: ${Math.round(c.best)}`}>
                <div className={cn("absolute inset-0 rounded-t", c.best >= TARGET ? "bg-primary" : "bg-primary/45")} />
              </div>
            ))}
            {Array.from({ length: Math.max(0, 8 - cycles.length) }).map((_, i) => (
              <div key={`e${i}`} className="flex-1" />
            ))}
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-2 text-sm">
            <div>
              <dt className="text-muted-foreground">{T.cycles[lang]}</dt>
              <dd className="text-lg font-semibold tabular-nums">{cycles.length}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{T.built[lang]}</dt>
              <dd className="text-lg font-semibold tabular-nums">{cycles.length * n + (pending ? n : 0)}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{T.best[lang]}</dt>
              <dd className="text-lg font-semibold tabular-nums">{Math.round(Math.min(best, 140))}</dd>
            </div>
          </dl>
        </div>
      </div>

      {done && (
        <p role="status" className="mt-5 rounded-lg bg-accent px-4 py-3 text-accent-foreground">
          {T.reached[lang].replace("{n}", String(cycles.length))}
        </p>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button type="button" onClick={step} disabled={done} className="inline-flex h-10 items-center gap-2 rounded-md border border-foreground/20 px-4 font-semibold hover:border-primary hover:text-primary disabled:opacity-50">
          {T.step[lang]}
        </button>
        <button type="button" onClick={runCycle} disabled={done} className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 font-semibold text-primary-foreground hover:bg-berry disabled:opacity-50">
          <Play className="size-4" />
          {T.cycle[lang]}
        </button>
        <button type="button" onClick={reset} className="inline-flex h-10 items-center gap-1.5 px-3 text-sm font-semibold text-muted-foreground hover:text-foreground">
          <RotateCcw className="size-3.5" />
          {T.reset[lang]}
        </button>
        <span className="ml-auto text-xs text-muted-foreground">{T.illustrative[lang]}</span>
      </div>
    </ModuleFrame>
  );
}
