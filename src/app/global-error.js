"use client";

import { company } from "@/content/company";
import { paths } from "@/lib/routes";

const pill = {
  display: "inline-flex",
  alignItems: "center",
  minHeight: 52,
  padding: "0 1.5rem",
  borderRadius: 999,
  border: "1px solid rgb(255 255 255 / 0.4)",
  background: "none",
  color: "#ffffff",
  font: "inherit",
  fontSize: 15,
  textDecoration: "none",
  cursor: "pointer",
};

/**
 * The last resort, for when even the frame around every page fails. It
 * replaces the whole document, so it leans on nothing else: no stylesheet, no
 * font and no picture.
 */
export default function GlobalError() {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100svh", display: "flex", alignItems: "flex-end", boxSizing: "border-box", padding: "2rem clamp(1.25rem, 3vw, 3rem)", background: "#186e8f", color: "#ffffff", fontFamily: "system-ui, sans-serif" }}>
        <title>This page did not load | Nexarrow</title>
        <meta name="theme-color" content="#186e8f" />
        <main>
          <p style={{ margin: 0, fontSize: 15 }}>{company.short}</p>
          <h1 style={{ margin: "1rem 0 0", maxWidth: "11em", fontSize: "clamp(2.6rem, 7vw, 7rem)", fontWeight: 400, lineHeight: 1, letterSpacing: "-0.045em" }}>Sorry, this page did not load.</h1>
          <p style={{ margin: "1.5rem 0 0", maxWidth: "36rem", fontSize: 17, lineHeight: 1.6 }}>The fault is on our side, not yours. Loading the page again nearly always helps.</p>
          <p style={{ display: "flex", flexWrap: "wrap", gap: 10, margin: "1.75rem 0 0" }}>
            <button type="button" onClick={() => window.location.reload()} style={{ ...pill, background: "#ffffff", color: "#0b0c10" }}>
              Load it again
            </button>
            <a href={paths.home} style={pill}>
              Back to the start
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
