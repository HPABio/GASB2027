import * as React from "react";

/**
 * The GASB helix ribbon.
 *
 * The logo is a short segment of a twisted ribbon: four slanted bands, with triangles where
 * the ribbon turns edge-on. This component continues that ribbon. Each band's projected
 * width follows |cos φ|; on the back face the slant mirrors, which reads as a twist.
 *
 * Motion: bands assemble once on page load (pure CSS, so it also works before hydration);
 * afterwards the twist only follows the pointer and scrolling. With prefers-reduced-motion
 * the ribbon is static.
 */
type Props = {
  bands?: number;
  className?: string;
  interactive?: boolean;
  /** radians of twist per band; π/6 ≈ the logo's proportions */
  twist?: number;
  label?: string;
};

const SLOPE = 79 / 328; // band rise per unit width, from the mark
const PERIOD = 46;
const THICK = 35;
const MAX_W = 330;
const VIEW_W = 420;

// gradient stops sampled from the mark (bottom-left → top-right)
const STOPS: [number, [number, number, number]][] = [
  [0, [0x4f, 0x13, 0x35]],
  [0.55, [0x8e, 0x0b, 0x55]],
  [1, [0xc4, 0x04, 0x6f]],
];
function colorAt(t: number, dim = 0) {
  let i = 0;
  while (i < STOPS.length - 2 && t > STOPS[i + 1]![0]) i++;
  const [t0, c0] = STOPS[i]!;
  const [t1, c1] = STOPS[i + 1]!;
  const k = Math.min(1, Math.max(0, (t - t0) / (t1 - t0)));
  const mix = c0.map((v, j) => Math.round((v + (c1[j]! - v) * k) * (1 - dim) + 0x22 * dim));
  return `rgb(${mix[0]} ${mix[1]} ${mix[2]})`;
}

export default function HelixRibbon({ bands = 16, className, interactive = true, twist = Math.PI / 6, label }: Props) {
  const height = bands * PERIOD + 90;
  const paths = React.useRef<(SVGPathElement | null)[]>([]);
  const state = React.useRef({ theta: 0.35, target: 0.35, raf: 0 });

  const draw = React.useCallback(() => {
    const { theta } = state.current;
    for (let i = 0; i < bands; i++) {
      const el = paths.current[i];
      if (!el) continue;
      // i = 0 is the bottom band
      const phi = theta + i * twist;
      const c = Math.cos(phi);
      const w = Math.max(2, Math.abs(c) * MAX_W);
      const scale = 1;
      const cx = VIEW_W / 2;
      const yBase = height - 45 - i * PERIOD;
      const rise = SLOPE * w * Math.sign(c || 1);
      const x0 = cx - (w / 2) * scale;
      const x1 = cx + (w / 2) * scale;
      const r = rise * scale;
      const th = THICK * (0.55 + 0.45 * Math.abs(c)) * scale;
      // parallelogram: bottom-left, bottom-right, top-right, top-left (rising to the right when c > 0)
      const yl = yBase + r / 2;
      const yr = yBase - r / 2;
      el.setAttribute("d", `M${x0.toFixed(1)} ${yl.toFixed(1)}L${x1.toFixed(1)} ${yr.toFixed(1)}L${x1.toFixed(1)} ${(yr - th).toFixed(1)}L${x0.toFixed(1)} ${(yl - th).toFixed(1)}Z`);
      const front = c >= 0;
      el.setAttribute("fill", colorAt(i / (bands - 1), front ? 0 : 0.38));
      el.setAttribute("opacity", front ? "1" : "0.72");
    }
  }, [bands, height, twist]);

  React.useEffect(() => {
    const s = state.current;
    if (!interactive || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tick = () => {
      s.theta += (s.target - s.theta) * 0.08;
      draw();
      s.raf = Math.abs(s.target - s.theta) > 0.0005 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!s.raf) s.raf = requestAnimationFrame(tick);
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      s.target = 0.35 + (e.clientX / window.innerWidth - 0.5) * 1.4 + window.scrollY / 420;
      kick();
    };
    const onScroll = () => {
      s.target = 0.35 + window.scrollY / 420;
      kick();
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(s.raf);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [draw, interactive]);

  const initial = React.useMemo(() => {
    const out: { d: string; fill: string; opacity: number }[] = [];
    for (let i = 0; i < bands; i++) {
      const c = Math.cos(0.35 + i * twist);
      const w = Math.max(2, Math.abs(c) * MAX_W);
      const cx = VIEW_W / 2;
      const yBase = height - 45 - i * PERIOD;
      const r = SLOPE * w * Math.sign(c || 1);
      const th = THICK * (0.55 + 0.45 * Math.abs(c));
      out.push({
        d: `M${(cx - w / 2).toFixed(1)} ${(yBase + r / 2).toFixed(1)}L${(cx + w / 2).toFixed(1)} ${(yBase - r / 2).toFixed(1)}L${(cx + w / 2).toFixed(1)} ${(yBase - r / 2 - th).toFixed(1)}L${(cx - w / 2).toFixed(1)} ${(yBase + r / 2 - th).toFixed(1)}Z`,
        fill: colorAt(i / (bands - 1), c >= 0 ? 0 : 0.38),
        opacity: c >= 0 ? 1 : 0.72,
      });
    }
    return out;
  }, [bands, height, twist]);

  return (
    <svg viewBox={`0 0 ${VIEW_W} ${height}`} className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} preserveAspectRatio="xMidYMid meet">
      {initial.map((p, i) => (
        <path
          key={i}
          ref={(el) => void (paths.current[i] = el)}
          d={p.d}
          fill={p.fill}
          opacity={p.opacity}
          className="motion-safe:animate-helix-in"
          style={{ animationDelay: `${120 + i * 45}ms`, transformBox: "fill-box", transformOrigin: "50% 50%" }}
        />
      ))}
    </svg>
  );
}
