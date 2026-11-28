import * as React from "react";
import { cn } from "@/lib/utils";
import { X, ArrowUpRight } from "lucide-react";

export type AtlasCity = {
  city: string;
  x: number;
  y: number;
  labs: { slug: string; name: string; institute: string; href: string }[];
  programs: { slug: string; name: string; university: string; href: string }[];
};

type Props = {
  width: number;
  height: number;
  germany: string;
  neighbours: string;
  cities: AtlasCity[];
  labels: {
    map: string;
    labs: string;
    programs: string;
    close: string;
    cities: string;
    labsCount: string;
    programsCount: string;
  };
};

/**
 * Interactive Atlas map. Every city is a real button (keyboard + screen reader friendly);
 * the list on the side mirrors the map so nothing is map-only.
 */
export default function AtlasMap({ width, height, germany, neighbours, cities, labels }: Props) {
  const [show, setShow] = React.useState({ labs: true, programs: true });
  const [active, setActive] = React.useState<string | null>(null);
  const [hover, setHover] = React.useState<string | null>(null);
  const sel = cities.find((c) => c.city === active) ?? null;
  const visible = cities.filter((c) => (show.labs && c.labs.length) || (show.programs && c.programs.length));
  const r = (n: number) => 5 + Math.sqrt(n) * 4.2;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="relative">
        <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label={labels.map}>
          {(["labs", "programs"] as const).map((k) => (
            <button
              key={k}
              aria-pressed={show[k]}
              onClick={() => setShow((s) => ({ ...s, [k]: !s[k] }))}
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors",
                show[k] ? "border-foreground bg-foreground text-background" : "text-muted-foreground hover:border-foreground/40",
              )}
            >
              {k === "labs" ? <span className="size-2.5 rounded-full bg-primary" /> : <span className="size-2 rotate-45 border-2 border-current" />}
              {k === "labs" ? labels.labs : labels.programs}
            </button>
          ))}
        </div>
        <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="group" aria-label={labels.map}>
          <path d={neighbours} className="fill-transparent stroke-border" strokeWidth={0.8} />
          <path d={germany} className="fill-mist stroke-foreground/25" strokeWidth={1.2} />
          {visible.map((c) => {
            const n = (show.labs ? c.labs.length : 0) + (show.programs ? c.programs.length : 0);
            const isActive = active === c.city;
            const isHover = hover === c.city;
            const hasLabs = show.labs && c.labs.length > 0;
            return (
              <g
                key={c.city}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                aria-label={`${c.city}: ${c.labs.length} ${labels.labs}, ${c.programs.length} ${labels.programs}`}
                onClick={() => setActive(isActive ? null : c.city)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(isActive ? null : c.city);
                  }
                }}
                onMouseEnter={() => setHover(c.city)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(c.city)}
                onBlur={() => setHover(null)}
                className="cursor-pointer outline-none [&:focus-visible_.ring]:opacity-100"
              >
                <circle className="ring opacity-0" cx={c.x} cy={c.y} r={r(n) + 7} fill="none" stroke="var(--ring)" strokeWidth={2} />
                {hasLabs ? (
                  <>
                    <circle cx={c.x} cy={c.y} r={r(n) + 5} className={cn("transition-opacity", isActive || isHover ? "fill-primary/25" : "fill-primary/10")} />
                    <circle cx={c.x} cy={c.y} r={r(n)} className={cn(isActive ? "fill-plum" : "fill-primary")} />
                    {n > 1 && (
                      <text x={c.x} y={c.y + 4} textAnchor="middle" className="pointer-events-none fill-white text-[11px] font-bold">
                        {n}
                      </text>
                    )}
                  </>
                ) : null}
                {show.programs && c.programs.length > 0 && (
                  <rect
                    x={c.x - 6 + (hasLabs ? -r(n) - 4 : 0)}
                    y={c.y - 6 + (hasLabs ? r(n) + 2 : 0)}
                    width={12}
                    height={12}
                    transform={`rotate(45 ${c.x + (hasLabs ? -r(n) - 4 : 0)} ${c.y + (hasLabs ? r(n) + 2 : 0)})`}
                    className="fill-background stroke-plum dark:stroke-[#f2c6dd]"
                    strokeWidth={2.5}
                  />
                )}
                {(isHover || isActive) && (
                  <text
                    x={c.x + r(n) + 8}
                    y={c.y + 5}
                    className="pointer-events-none fill-foreground text-[14px] font-semibold"
                    paintOrder="stroke"
                    stroke="var(--background)"
                    strokeWidth={4}
                    strokeLinejoin="round"
                  >
                    {c.city}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="min-w-0">
        {sel ? (
          <div className="rounded-2xl border p-6" aria-live="polite">
            <div className="flex items-start justify-between gap-4">
              <h2 className="heading-2">{sel.city}</h2>
              <button onClick={() => setActive(null)} className="inline-flex size-9 items-center justify-center rounded-md hover:bg-accent" aria-label={labels.close}>
                <X className="size-4" />
              </button>
            </div>
            {sel.programs.length > 0 && (
              <>
                <h3 className="mt-6 text-sm font-semibold text-muted-foreground">{labels.programs}</h3>
                <ul className="mt-2 grid gap-2">
                  {sel.programs.map((p) => (
                    <li key={p.slug}>
                      <a href={p.href} className="group block rounded-lg border p-3 hover:border-primary">
                        <span className="block font-semibold group-hover:text-primary">{p.name}</span>
                        <span className="text-sm text-muted-foreground">{p.university}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {sel.labs.length > 0 && (
              <>
                <h3 className="mt-6 text-sm font-semibold text-muted-foreground">{labels.labs}</h3>
                <ul className="mt-2 divide-y">
                  {sel.labs.map((l) => (
                    <li key={l.slug}>
                      <a href={l.href} className="group flex items-start justify-between gap-3 py-2.5">
                        <span>
                          <span className="block font-semibold group-hover:text-primary">{l.name}</span>
                          <span className="text-sm text-muted-foreground">{l.institute}</span>
                        </span>
                        <ArrowUpRight className="mt-1 size-4 shrink-0 opacity-0 group-hover:opacity-100" aria-hidden />
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        ) : (
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground">
              {visible.length} {labels.cities}
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
              {visible.map((c) => (
                <li key={c.city}>
                  <button
                    onClick={() => setActive(c.city)}
                    onMouseEnter={() => setHover(c.city)}
                    onMouseLeave={() => setHover(null)}
                    className="flex w-full items-baseline justify-between gap-2 border-b py-2 text-left hover:text-primary"
                  >
                    <span className="font-medium">{c.city}</span>
                    <span className="text-sm text-muted-foreground tabular-nums">
                      {show.labs ? c.labs.length : 0}
                      {show.programs && c.programs.length > 0 ? ` + ${c.programs.length}` : ""}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
