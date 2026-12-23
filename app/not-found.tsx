import Link from "next/link";

export const metadata = {
  title: "Seite nicht gefunden · Pagina non trovata – Dr. Erich Bertol",
};

export default function NotFound() {
  return (
    <main id="content" className="notfound">
      <section className="notfound-inner">
        <p className="notfound-code">404</p>
        <h1>Seite nicht gefunden · Pagina non trovata</h1>
        <p className="intro-copy">
          Die aufgerufene Seite gibt es nicht.
          <br />
          <span lang="it">La pagina richiesta non esiste.</span>
        </p>
        <div className="button-row">
          <Link className="button button-accent" href="/">Zur Startseite</Link>
          <Link className="button" href="/it/" lang="it">Pagina iniziale</Link>
        </div>
        <p className="notfound-call">
          <a className="phone-link" href="tel:+390473661012">0473 661012</a>
        </p>
        <p className="notfound-meta">
          Dr. Erich Bertol · Otto-Huber-Straße 45, 39012 Meran/Merano
        </p>
      </section>
    </main>
  );
}
