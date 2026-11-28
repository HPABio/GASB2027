import * as React from "react";
import { cn } from "@/lib/utils";
import { ModuleFrame, Chip, type Lang } from "./shared";
import { HeartPulse, Wheat, Shirt, FlaskConical, Leaf, ScanSearch, ExternalLink } from "lucide-react";

export type AppItem = { slug: string; sector: string; maturity: "research" | "pilot" | "market"; title: string; body: string; example: string; where?: string; source?: string };

const SECTORS: Record<string, { icon: any; en: string; de: string; color: string }> = {
  health: { icon: HeartPulse, en: "Health", de: "Gesundheit", color: "var(--cat-1)" },
  food: { icon: Wheat, en: "Food", de: "Ernährung", color: "var(--cat-3)" },
  materials: { icon: Shirt, en: "Materials", de: "Materialien", color: "var(--cat-4)" },
  chemicals: { icon: FlaskConical, en: "Chemicals & energy", de: "Chemie & Energie", color: "var(--cat-5)" },
  environment: { icon: Leaf, en: "Environment", de: "Umwelt", color: "var(--cat-2)" },
  diagnostics: { icon: ScanSearch, en: "Diagnostics", de: "Diagnostik", color: "var(--cat-6)" },
};
const MATURITY = {
  research: { en: "Research", de: "Forschung", cls: "bg-muted text-muted-foreground" },
  pilot: { en: "Pilot", de: "Pilot", cls: "bg-[#fdf1dc] text-[#7a4b00] dark:bg-[#3a2a10] dark:text-[#f3cf8c]" },
  market: { en: "On the market", de: "Auf dem Markt", cls: "bg-[#e3f4ef] text-[#0f5a50] dark:bg-[#10302b] dark:text-[#9fe3d6]" },
};
const T = {
  title: { en: "Explore applications", de: "Anwendungen erkunden" },
  hint: { en: "Filter by sector and maturity", de: "Nach Bereich und Reifegrad filtern" },
  all: { en: "All", de: "Alle" },
  count: { en: "{n} of {t} examples", de: "{n} von {t} Beispielen" },
  source: { en: "Source", de: "Quelle" },
};

export default function Applications({ lang, items }: { lang: Lang; items: AppItem[] }) {
  const [sector, setSector] = React.useState<string>("all");
  const [maturity, setMaturity] = React.useState<string>("all");
  const shown = items.filter((i) => (sector === "all" || i.sector === sector) && (maturity === "all" || i.maturity === maturity));
  return (
    <ModuleFrame title={T.title[lang]} hint={T.hint[lang]} lang={lang}>
      <div className="flex flex-wrap gap-2" role="group" aria-label={T.hint[lang]}>
        <Chip pressed={sector === "all"} onClick={() => setSector("all")}>
          {T.all[lang]}
        </Chip>
        {Object.entries(SECTORS).map(([k, s]) => (
          <Chip key={k} pressed={sector === k} onClick={() => setSector(k)}>
            <s.icon className="size-4" aria-hidden style={{ color: sector === k ? undefined : s.color }} />
            {s[lang]}
          </Chip>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="group">
        {(["all", "research", "pilot", "market"] as const).map((m) => (
          <button key={m} type="button" aria-pressed={maturity === m} onClick={() => setMaturity(m)} className={cn("h-8 rounded-md px-3 text-sm font-semibold", maturity === m ? "bg-accent text-accent-foreground ring-1 ring-primary/40" : "text-muted-foreground hover:text-foreground")}>
            {m === "all" ? T.all[lang] : MATURITY[m][lang]}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
        {T.count[lang].replace("{n}", String(shown.length)).replace("{t}", String(items.length))}
      </p>
      <ul className="mt-3 grid gap-3 md:grid-cols-2">
        {shown.map((a) => {
          const s = SECTORS[a.sector] ?? SECTORS.health!;
          const m = MATURITY[a.maturity];
          return (
            <li key={a.slug} className="flex flex-col rounded-xl border p-5" style={{ boxShadow: `inset 3px 0 0 ${s.color}` }}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: s.color }}>
                  <s.icon className="size-4" aria-hidden />
                  {s[lang]}
                </span>
                <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold", m.cls)}>{m[lang]}</span>
              </div>
              <h4 className="mt-3 text-lg leading-snug font-semibold">{a.title}</h4>
              <p className="mt-2 flex-1 text-[0.98rem] leading-relaxed text-muted-foreground">{a.body}</p>
              <p className="mt-3 text-sm">
                <span className="font-semibold">{a.example}</span>
                {a.where && <span className="text-muted-foreground">, {a.where}</span>}
              </p>
              {a.source && (
                <a href={a.source} target="_blank" rel="noopener" className="mt-2 inline-flex items-center gap-1 self-start text-sm font-medium text-primary hover:underline">
                  {T.source[lang]}
                  <ExternalLink className="size-3.5" aria-hidden />
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </ModuleFrame>
  );
}
