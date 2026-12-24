import "./globals.css";
import type { Metadata } from "next";
import RootDocument from "../components/RootDocument";
import { siteIcons } from "../components/pageMeta";
import { addressLine, phone, practice, routes, siteUrl } from "../components/site";

// 404 for every unknown URL. With two root layouts (app/(de), app/(it)) there is no
// shared layout to render app/not-found.tsx in, so Next needs global-not-found
// (experimental.globalNotFound in next.config.ts). It renders its own <html>.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Seite nicht gefunden · Pagina non trovata – Dr. Erich Bertol",
  icons: siteIcons,
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <RootDocument language="de">
      {/* Static header without the menu: brand back to the start page, plus the call
          link (on phones the number in the page body takes over, as on every page). */}
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href={routes.de.home}>
            <img src="/eb-monogram.png" alt="" width={320} height={131} />
            <span className="brand-copy">
              <strong>{practice.name}</strong>
              <span>Facharzt für Orthopädie</span>
            </span>
          </a>
          <a className="header-call" href={phone.href}>
            <span className="header-call-number">{phone.display}</span>
            <span className="header-call-label">
              Anrufen · <span lang="it">Chiama</span>
            </span>
          </a>
        </div>
      </header>
      <main id="content" className="notfound">
        <section className="notfound-inner">
          <p className="notfound-code">404</p>
          <h1>
            Seite nicht gefunden
            <br />
            <span lang="it">Pagina non trovata</span>
          </h1>
          <p className="intro-copy">
            Die aufgerufene Seite gibt es nicht.
            <br />
            <span lang="it">La pagina richiesta non esiste.</span>
          </p>
          <div className="button-row">
            <a className="button button-accent" href={routes.de.home}>Zur Startseite</a>
            <a className="button" href={routes.it.home} lang="it">Pagina iniziale</a>
          </div>
          <p className="notfound-call">
            <a className="phone-link" href={phone.href}>{phone.display}</a>
          </p>
          <p className="notfound-meta">
            {practice.name} · {addressLine("de")}/{practice.address.city.it}
          </p>
        </section>
      </main>
    </RootDocument>
  );
}
