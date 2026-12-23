import localFont from "next/font/local";

// Self-hosted fonts (SIL Open Font License 1.1, see app/fonts/OFL-*.txt and LIZENZEN.md).
// Served from our own domain under /_next/static/media: no request to Google or a CDN.
// Latin subset from Fontsource 5.3: covers German and Italian letters, not the arrows → ←
// (those come from the fallback font).

export const textFont = localFont({
  src: [
    { path: "../app/fonts/AtkinsonHyperlegibleNext-400.woff2", weight: "400", style: "normal" },
    { path: "../app/fonts/AtkinsonHyperlegibleNext-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-text",
  display: "swap",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});

export const headingFont = localFont({
  src: [{ path: "../app/fonts/SourceSerif4-400.woff2", weight: "400", style: "normal" }],
  variable: "--font-heading",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const fontVariables = `${textFont.variable} ${headingFont.variable}`;
