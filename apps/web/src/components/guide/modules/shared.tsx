import * as React from "react";
import { cn } from "@/lib/utils";

export type Lang = "en" | "de";

/** Pick a string for the current language. */
export const tx = <T,>(lang: Lang, v: { en: T; de: T }) => v[lang];

/** Common frame for every interactive module. */
export function ModuleFrame({ title, hint, children, className, lang }: { title: string; hint?: string; children: React.ReactNode; className?: string; lang: Lang }) {
  return (
    <section className={cn("not-prose my-10 rounded-2xl border bg-card p-5 shadow-[0_1px_0_rgba(49,26,37,0.04)] sm:p-7", className)} aria-label={title}>
      <header className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="flex items-center gap-2.5 text-lg font-semibold">
          <span className="strand text-primary" aria-hidden="true" style={{ height: 10 }}>
            <i style={{ width: 12, height: 4 }} />
            <i style={{ width: 12, height: 4 }} />
            <i style={{ width: 12, height: 4 }} />
          </span>
          {title}
        </h3>
        <span className="text-sm text-muted-foreground">{hint ?? (lang === "de" ? "Ausprobieren" : "Try it")}</span>
      </header>
      {children}
    </section>
  );
}

/** Pill button used for filters and choices (aria-pressed). */
export function Chip({ pressed, onClick, children, className }: { pressed: boolean; onClick: () => void; children: React.ReactNode; className?: string }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors",
        pressed ? "border-foreground bg-foreground text-background" : "hover:border-foreground/40",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function useReducedMotion() {
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** Small deterministic PRNG so simulations are reproducible per run. */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** SBOL Visual-style glyphs for genetic parts (the field's own diagram standard). */
export function PartGlyph({ kind, className, title }: { kind: "promoter" | "rbs" | "cds" | "terminator"; className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <line x1="0" y1="34" x2="48" y2="34" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
      {kind === "promoter" && <path d="M12 34V14h20m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />}
      {kind === "rbs" && <path d="M12 34a12 12 0 0 1 24 0Z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2.5" />}
      {kind === "cds" && <path d="M6 24h26l10 10-10 10H6Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />}
      {kind === "terminator" && <path d="M24 34V12M12 12h24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />}
    </svg>
  );
}
