import React from "react";

/** Short orientation for editors on the dashboard. */
export function Welcome() {
  const web = process.env.WEB_URL ?? "http://localhost:4321";
  return (
    <div style={{ marginBottom: 24, padding: "20px 24px", borderRadius: 12, border: "1px solid var(--theme-elevation-150)", background: "var(--theme-elevation-50)" }}>
      <h2 style={{ margin: 0, fontSize: 20 }}>Welcome to the GASB CMS · Willkommen im GASB-CMS</h2>
      <p style={{ margin: "8px 0 0", maxWidth: 760, lineHeight: 1.55 }}>
        Edit content in English and switch the locale (top right) for German. Published changes rebuild the website automatically within a few minutes. New job
        submissions and contact messages arrive under <strong>Community</strong>.
      </p>
      <p style={{ margin: "8px 0 0" }}>
        <a href={web} target="_blank" rel="noopener">
          Open the website ↗
        </a>
      </p>
    </div>
  );
}
