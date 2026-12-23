import type { ReactNode } from "react";
import { fontVariables } from "./fonts";
import type { Language } from "./site";

// Shared <html>/<body> for the two root layouts, app/(de) and app/(it).
// Two root layouts are the only way to get <html lang="it"> on the Italian
// pages in a static export. Moving between them is a full page load, which
// changes nothing here because all links are plain <a> elements.
export default function RootDocument({ language, children }: { language: Language; children: ReactNode }) {
  return (
    <html lang={language} className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
