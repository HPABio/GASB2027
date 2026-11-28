import * as React from "react";

/**
 * Reading progress drawn as the GASB strand: a row of slanted bands that fill as you read.
 * Reuses the logo's 13.5° band geometry (the site's signature motif).
 */
export default function ReadingStrand({ label, bands = 28 }: { label: string; bands?: number }) {
  const [p, setP] = React.useState(0);
  React.useEffect(() => {
    const el = document.querySelector("[data-chapter-body]");
    const onScroll = () => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.6;
      setP(Math.max(0, Math.min(1, (-r.top + window.innerHeight * 0.25) / Math.max(1, total))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  const filled = Math.round(p * bands);
  return (
    <div className="pointer-events-none fixed inset-x-0 top-[var(--header-h)] z-30 border-b border-border/60 bg-background/80 backdrop-blur" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(p * 100)}>
      <div className="container-page flex h-3 items-center gap-[3px]">
        {Array.from({ length: bands }).map((_, i) => (
          <span key={i} className="h-[5px] flex-1 transition-colors duration-200" style={{ transform: "skewY(-13.5deg)", background: i < filled ? "var(--primary)" : "var(--border)" }} />
        ))}
      </div>
    </div>
  );
}
