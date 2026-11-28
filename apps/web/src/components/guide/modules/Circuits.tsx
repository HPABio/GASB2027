import * as React from "react";
import { cn } from "@/lib/utils";
import { ModuleFrame, Chip, useReducedMotion, type Lang } from "./shared";
import { Pause, Play, RotateCcw } from "lucide-react";

/**
 * Two classic circuits from 2000, simulated with their published model equations:
 *  - Toggle switch (Gardner, Cantor & Collins): u' = a/(1+v^b) − u, v' = a/(1+u^g) − v
 *  - Repressilator (Elowitz & Leibler): m_i' = −m_i + α/(1+p_j^n) + α0, p_i' = −β(p_i − m_i)
 */
type Mode = "toggle" | "repressilator";
const COLORS = ["var(--cat-1)", "var(--cat-2)", "var(--cat-4)"];
const WINDOW = 400; // samples shown

const T = {
  title: { en: "Genetic circuits in action", de: "Genetische Schaltkreise in Aktion" },
  hint: { en: "Simulated with the published models", de: "Simuliert mit den veröffentlichten Modellen" },
  toggle: { en: "Toggle switch", de: "Kippschalter" },
  repressilator: { en: "Repressilator", de: "Repressilator" },
  inducerA: { en: "Pulse inducer 1", de: "Induktor 1 geben" },
  inducerB: { en: "Pulse inducer 2", de: "Induktor 2 geben" },
  pause: { en: "Pause", de: "Pause" },
  play: { en: "Play", de: "Abspielen" },
  reset: { en: "Reset", de: "Zurücksetzen" },
  proteinA: { en: "Repressor A", de: "Repressor A" },
  proteinB: { en: "Repressor B", de: "Repressor B" },
  time: { en: "time", de: "Zeit" },
  level: { en: "protein level", de: "Proteinmenge" },
  toggleText: {
    en: "Two genes switch each other off. Whichever wins stays on, even after the signal is gone: the cell remembers. Give a short pulse of inducer to flip it.",
    de: "Zwei Gene schalten sich gegenseitig ab. Welches gewinnt, bleibt an, auch wenn das Signal weg ist: Die Zelle erinnert sich. Ein kurzer Induktor-Puls schaltet um.",
  },
  repText: {
    en: "Three genes in a ring, each switching off the next. None can stay on for long, so the levels rise and fall in turn, like a clock.",
    de: "Drei Gene im Kreis, jedes schaltet das nächste ab. Keines kann lange an bleiben, also steigen und fallen die Mengen nacheinander, wie bei einer Uhr.",
  },
  state: { en: "State: {s} is on", de: "Zustand: {s} ist an" },
};

function useSim(mode: Mode, running: boolean, reduced: boolean) {
  const [series, setSeries] = React.useState<number[][]>([]);
  const st = React.useRef({ x: [] as number[], pulse: [0, 0] as number[], t: 0 });

  const init = React.useCallback(() => {
    st.current = mode === "toggle" ? { x: [8, 0.5], pulse: [0, 0], t: 0 } : { x: [0.2, 0.1, 0.3, 1, 1.5, 2.2], pulse: [0, 0], t: 0 };
    setSeries([]);
  }, [mode]);

  const advance = React.useCallback(
    (steps: number) => {
      const s = st.current;
      const out: number[][] = [];
      for (let k = 0; k < steps; k++) {
        if (mode === "toggle") {
          const dt = 0.05;
          const [u, v] = s.x as [number, number];
          const a = 10;
          // an inducer inactivates one repressor while it is present
          const uEff = u * (1 - 0.97 * Math.min(1, s.pulse[0]!));
          const vEff = v * (1 - 0.97 * Math.min(1, s.pulse[1]!));
          const du = a / (1 + vEff ** 2) - u;
          const dv = a / (1 + uEff ** 2) - v;
          s.x = [u + du * dt, v + dv * dt];
          s.pulse = s.pulse.map((p) => Math.max(0, p - dt / 6));
          if (k % 4 === 0) out.push([s.x[0]!, s.x[1]!]);
        } else {
          const dt = 0.01;
          const [m1, m2, m3, p1, p2, p3] = s.x as number[];
          const alpha = 216,
            a0 = 0.216,
            beta = 5,
            n = 2;
          const dm1 = -m1! + alpha / (1 + p3! ** n) + a0;
          const dm2 = -m2! + alpha / (1 + p1! ** n) + a0;
          const dm3 = -m3! + alpha / (1 + p2! ** n) + a0;
          const dp1 = -beta * (p1! - m1!);
          const dp2 = -beta * (p2! - m2!);
          const dp3 = -beta * (p3! - m3!);
          s.x = [m1! + dm1 * dt, m2! + dm2 * dt, m3! + dm3 * dt, p1! + dp1 * dt, p2! + dp2 * dt, p3! + dp3 * dt];
          if (k % 10 === 0) out.push([s.x[3]!, s.x[4]!, s.x[5]!]);
        }
        s.t++;
      }
      setSeries((prev) => [...prev, ...out].slice(-WINDOW));
    },
    [mode],
  );

  React.useEffect(() => {
    init();
    // start with a pre-computed, static window; motion begins only when the reader presses Play or pulses
    advance(mode === "toggle" ? WINDOW * 4 : WINDOW * 10);
  }, [init, advance, mode]);

  React.useEffect(() => {
    if (reduced || !running) return;
    let raf = 0;
    const tick = () => {
      advance(mode === "toggle" ? 8 : 40);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, reduced, advance, mode]);

  const pulse = (i: number) => {
    st.current.pulse[i] = 1;
    if (reduced) advance(WINDOW * 2);
  };
  const resetAll = () => {
    init();
    advance(mode === "toggle" ? WINDOW * 4 : WINDOW * 10);
  };
  return { series, reset: resetAll, pulse };
}

export default function Circuits({ lang }: { lang: Lang }) {
  const [mode, setMode] = React.useState<Mode>("toggle");
  const [running, setRunning] = React.useState(false);
  const reduced = useReducedMotion();
  const sim = useSim(mode, running, reduced);
  const { series, reset } = sim;
  const pulse = (i: number) => {
    sim.pulse(i);
    if (!reduced) setRunning(true);
  };

  const W = 560,
    H = 180;
  const max = mode === "toggle" ? 11 : Math.max(10, ...series.flat());
  const lines = (series[0]?.length ? series[0].map((_, j) => series.map((row, i) => `${((i / (WINDOW - 1)) * W).toFixed(1)},${(H - (row[j]! / max) * (H - 8)).toFixed(1)}`).join(" ")) : []) as string[];
  const last = series.at(-1);
  const onName = last && mode === "toggle" ? (last[0]! > last[1]! ? T.proteinA[lang] : T.proteinB[lang]) : "";
  const labels = mode === "toggle" ? [T.proteinA[lang], T.proteinB[lang]] : ["LacI", "TetR", "cI"];

  return (
    <ModuleFrame title={T.title[lang]} hint={T.hint[lang]} lang={lang}>
      <div className="flex flex-wrap items-center gap-2">
        <Chip pressed={mode === "toggle"} onClick={() => { setMode("toggle"); setRunning(false); }}>
          {T.toggle[lang]}
        </Chip>
        <Chip pressed={mode === "repressilator"} onClick={() => { setMode("repressilator"); setRunning(false); }}>
          {T.repressilator[lang]}
        </Chip>
      </div>
      <p className="mt-4 max-w-[65ch] text-[1.02rem] leading-relaxed">{mode === "toggle" ? T.toggleText[lang] : T.repText[lang]}</p>

      <figure className="mt-5">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full rounded-lg border bg-background" role="img" aria-label={`${mode === "toggle" ? T.toggle[lang] : T.repressilator[lang]}: ${T.level[lang]} / ${T.time[lang]}`}>
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} className="stroke-border" strokeDasharray="3 5" />
          ))}
          {lines.map((pts, j) => (
            <polyline key={j} points={pts} fill="none" stroke={COLORS[j]} strokeWidth="2.5" strokeLinejoin="round" />
          ))}
        </svg>
        <figcaption className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
          {labels.map((l, j) => (
            <span key={l} className="inline-flex items-center gap-2">
              <span className="h-1 w-5 rounded-full" style={{ background: COLORS[j] }} aria-hidden />
              {l}
            </span>
          ))}
          {mode === "toggle" && onName && (
            <span className="ml-auto font-semibold" aria-live="polite">
              {T.state[lang].replace("{s}", onName)}
            </span>
          )}
        </figcaption>
      </figure>

      <div className="mt-4 flex flex-wrap gap-2">
        {mode === "toggle" && (
          <>
            <button type="button" onClick={() => pulse(0)} className="inline-flex h-10 items-center rounded-md border px-4 text-sm font-semibold hover:border-[var(--cat-1)]" style={{ boxShadow: "inset 3px 0 0 var(--cat-1)" }}>
              {T.inducerA[lang]}
            </button>
            <button type="button" onClick={() => pulse(1)} className="inline-flex h-10 items-center rounded-md border px-4 text-sm font-semibold hover:border-[var(--cat-2)]" style={{ boxShadow: "inset 3px 0 0 var(--cat-2)" }}>
              {T.inducerB[lang]}
            </button>
          </>
        )}
        {!reduced && (
          <button type="button" onClick={() => setRunning((r) => !r)} className={cn("inline-flex h-10 items-center gap-1.5 rounded-md px-3 text-sm font-semibold text-muted-foreground hover:text-foreground")} aria-pressed={!running}>
            {running ? <Pause className="size-4" /> : <Play className="size-4" />}
            {running ? T.pause[lang] : T.play[lang]}
          </button>
        )}
        <button type="button" onClick={reset} className="inline-flex h-10 items-center gap-1.5 px-3 text-sm font-semibold text-muted-foreground hover:text-foreground">
          <RotateCcw className="size-3.5" />
          {T.reset[lang]}
        </button>
      </div>
    </ModuleFrame>
  );
}
