import "./globals.css";
import type { Metadata } from "next";
import RootDocument from "../components/RootDocument";
import { addressLine, phone, practice, routes, siteUrl } from "../components/site";

// 404 for every unknown URL. With two root layouts (app/(de), app/(it)) there is no
// shared layout to render app/not-found.tsx in, so Next needs global-not-found
// (experimental.globalNotFound in next.config.ts). It renders its own <html>.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Seite nicht gefunden · Pagina non trovata – Dr. Erich Bertol",
  icons: { icon: "/favicon.svg" },
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <RootDocument language="de">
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
