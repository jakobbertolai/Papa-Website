// Placeholder for content Dr. Bertol has not confirmed yet. `q` is the question
// number from outputs/etappe-3/1-gespraech-dr-bertol.md (one level above the repo).
//
// Safety net: a production build fails while any placeholder is still rendered,
// so an unfinished draft can never go live. Vercel sets VERCEL_ENV=production
// only for deployments of `main`; branch previews build normally.
// Local check: DRAFT_GUARD=1 npm run build
import type { ReactNode } from "react";

// `quiet`: the text is a finished proposal that only awaits his approval (e.g. the
// Kernsatz, F20). It renders without the yellow mark, so the preview shows the page
// as it would go live, but it blocks a production build all the same.
export default function Todo({ q, quiet = false, children }: { q: string; quiet?: boolean; children: ReactNode }) {
  if (process.env.VERCEL_ENV === "production" || process.env.DRAFT_GUARD === "1") {
    throw new Error(`Offener Platzhalter ${q}: erst nach Freigabe durch Dr. Bertol live stellen.`);
  }
  if (quiet) return <>{children}</>;
  return (
    <mark className="draft-todo">
      {children} <span className="draft-todo-q">{q}</span>
    </mark>
  );
}
