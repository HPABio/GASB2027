import * as React from "react";
import { cn } from "@/lib/utils";
import { ModuleFrame, Chip, type Lang } from "./shared";

export type MilestoneView = { year: number; title: string; body: string; category: string; source?: string };

const CATS: Record<string, { en: string; de: string; color: string }> = {
  tools: { en: "Tools", de: "Werkzeuge", color: "var(--cat-1)" },
  organisms: { en: "Organisms", de: "Organismen", color: "var(--cat-2)" },
  medicine: { en: "Medicine", de: "Medizin", color: "var(--cat-4)" },
  industry: { en: "Industry", de: "Industrie", color: "var(--cat-3)" },
  society: { en: "Society & policy", de: "Gesellschaft & Politik", color: "var(--cat-5)" },
};
const ERAS = [
  { from: 1950, to: 1999, en: "Reading and cutting", de: "Lesen und Schneiden" },
  { from: 2000, to: 2019, en: "Engineering", de: "Konstruieren" },
  { from: 2020, to: 2100, en: "Automation and AI", de: "Automatisierung und KI" },
];
const T = { title: { en: "Seventy years of synthetic biology", de: "Siebzig Jahre Synthetische Biologie" }, hint: { en: "Filter by theme", de: "Nach Thema filtern" }, all: { en: "All", de: "Alle" }, source: { en: "Source", de: "Quelle" } };

export default function Timeline({ lang, items }: { lang: Lang; items: MilestoneView[] }) {
  const [cat, setCat] = React.useState("all");
  const shown = items.filter((m) => cat === "all" || m.category === cat).sort((a, b) => a.year - b.year || a.title.localeCompare(b.title));
  return (
    <ModuleFrame title={T.title[lang]} hint={T.hint[lang]} lang={lang}>
      <div className="flex flex-wrap gap-2" role="group" aria-label={T.hint[lang]}>
        <Chip pressed={cat === "all"} onClick={() => setCat("all")}>
          {T.all[lang]}
        </Chip>
        {Object.entries(CATS).map(([k, c]) => (
          <Chip key={k} pressed={cat === k} onClick={() => setCat(k)}>
            <span className="size-2.5 rounded-full" style={{ background: c.color }} aria-hidden />
            {c[lang]}
          </Chip>
        ))}
      </div>
      <div className="mt-6 grid gap-8">
        {ERAS.map((era) => {
          const list = shown.filter((m) => m.year >= era.from && m.year <= era.to);
          if (!list.length) return null;
          return (
            <section key={era.from}>
              <h4 className="text-sm font-semibold text-muted-foreground">
                {era[lang]}, {era.from}–{era.to > 2050 ? (lang === "de" ? "heute" : "today") : era.to}
              </h4>
              <ol className="relative mt-3 ml-[3.25rem] border-l pl-6">
                {list.map((m, i) => {
                  const c = CATS[m.category] ?? CATS.tools!;
                  return (
                    <li key={`${m.year}-${i}`} className="relative pb-5 last:pb-0">
                      <span className="absolute top-1 -left-[1.95rem] size-3 rounded-full ring-4 ring-card" style={{ background: c.color }} aria-hidden />
                      <span className="absolute top-0 -left-[5.4rem] w-12 text-right text-sm font-semibold tabular-nums">{m.year}</span>
                      <h5 className="font-semibold leading-snug">{m.title}</h5>
                      <p className={cn("mt-1 text-[0.97rem] leading-relaxed text-muted-foreground")}>
                        {m.body}{" "}
                        {m.source && (
                          <a href={m.source} target="_blank" rel="noopener" className="text-primary hover:underline">
                            {T.source[lang]}
                          </a>
                        )}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </ModuleFrame>
  );
}
