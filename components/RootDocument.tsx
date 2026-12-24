import type { ReactNode } from "react";
import { fontVariables } from "./fonts";
import type { Language } from "./site";

// Marks a visit that came from another page of this site (same-origin referrer).
// globals.css plays the opening sequence (hero rise, slow portrait zoom) only
// when this mark is missing, i.e. once on arrival from outside, not again on
// every click: each navigation here is a full page load. Runs before the first
// paint; no storage, no cookie. Without JS the sequence simply always plays.
const arrivalScript = `try{var r=document.referrer;if(r&&new URL(r).origin===location.origin)document.documentElement.dataset.nav="internal"}catch(e){}`;

// Shared <html>/<body> for the two root layouts, app/(de) and app/(it).
// Two root layouts are the only way to get <html lang="it"> on the Italian
// pages in a static export. Moving between them is a full page load, which
// changes nothing here because all links are plain <a> elements.
// suppressHydrationWarning: the script above adds data-nav to <html> before React loads.
export default function RootDocument({ language, children }: { language: Language; children: ReactNode }) {
  return (
    <html lang={language} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: arrivalScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
