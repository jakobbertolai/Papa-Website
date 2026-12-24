import localFont from "next/font/local";

// Self-hosted fonts (SIL Open Font License 1.1, see app/fonts/OFL-*.txt and LIZENZEN.md).
// Served from our own domain under /_next/static/media: no request to Google or a CDN.
// Latin subset from Fontsource 5.3: covers German and Italian letters, not the arrows → ←
// (those come from the fallback font). Digits come from Source Serif (digitFont below).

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

// Digits 0–9 from Source Serif, everywhere. Atkinson Hyperlegible draws a slashed
// zero, which made the phone number, postcode and VAT number read like "Ø473 661Ø12";
// this Latin subset has no unslashed alternate. unicode-range limits this face to the
// digits, so all other characters fall through to the next family in --font-sans.
// Same file and the same options as headingFont, so Next emits the identical URL
// and the browser loads the file only once. The generated "digitFont Fallback" face
// has no unicode-range and would catch every letter, so globals.css names the family
// "digitFont" directly instead of using var(--font-digits). If a Next upgrade renames
// the family, digits simply fall back to Atkinson.
export const digitFont = localFont({
  src: [{ path: "../app/fonts/SourceSerif4-400.woff2", weight: "400", style: "normal" }],
  variable: "--font-digits",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  declarations: [{ prop: "unicode-range", value: "U+0030-0039" }],
});

// Display cut for h1 and h2: a static instance of the Source Serif 4 variable font
// (Fontsource 5.3.2, latin, opsz 60, wght 340), cut with fontTools.varLib.instancer.
// The optical size for large type gives finer hairlines and tighter spacing; the
// variable font itself would weigh about 120 KB instead of 20 KB.
// Renamed "Bertol Serif" inside the file: a modified OFL font may not carry a
// Reserved Font Name, and Adobe reserves "Source" for its Source fonts.
export const displayFont = localFont({
  src: [{ path: "../app/fonts/BertolSerif-Display.woff2", weight: "340", style: "normal" }],
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

// Italic for the one set sentence per page (experience line, chapter intros):
// same source, opsz 24, wght 400. Not preloaded: it is never in the first screen
// on phones, and the browser fetches it only where it is used.
export const italicFont = localFont({
  src: [{ path: "../app/fonts/BertolSerif-Italic.woff2", weight: "400", style: "italic" }],
  variable: "--font-italic",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const fontVariables = `${textFont.variable} ${headingFont.variable} ${digitFont.variable} ${displayFont.variable} ${italicFont.variable}`;
