import React from "react";

const P = 110.33;
const stripes = [0, 1, 2, 3].map((i) => `M101 ${112.5 + P * i} 429 ${191.5 + P * i} 429 ${276.5 + P * i} 101 ${197.5 + P * i}Z`);

function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg viewBox="0 0 530 721" height={size} aria-hidden="true">
      <defs>
        <linearGradient id="gasb-cms-g" gradientUnits="userSpaceOnUse" x1="0" y1="721" x2="530" y2="0">
          <stop offset="0" stopColor="#4f1335" />
          <stop offset=".55" stopColor="#8e0b55" />
          <stop offset="1" stopColor="#c4046f" />
        </linearGradient>
      </defs>
      <rect x="8.5" y="8.5" width="513" height="704" rx="23.5" fill="none" stroke="url(#gasb-cms-g)" strokeWidth="17" />
      <g fill="url(#gasb-cms-g)">
        <path d="M101 88 266 43 266 127Z" />
        {stripes.map((d) => (
          <path key={d} d={d} />
        ))}
        <path d="M266 590 429 633 266 674Z" />
      </g>
    </svg>
  );
}

export function Logo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <Mark size={64} />
      <div style={{ lineHeight: 1.1 }}>
        <div style={{ fontSize: 34, fontWeight: 250, letterSpacing: "0.04em" }}>GASB</div>
        <div style={{ fontSize: 13, opacity: 0.7 }}>Content management</div>
      </div>
    </div>
  );
}

export function Icon() {
  return <Mark size={26} />;
}
