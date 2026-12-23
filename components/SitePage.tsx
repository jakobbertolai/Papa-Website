"use client";

import { useEffect, useRef, useState } from "react";

type Language = "de" | "it";
type PageName =
  | "home"
  | "services"
  | "manualMedicine"
  | "infiltrations"
  | "practice"
  | "about"
  | "contact"
  | "imprint"
  | "privacy";

type PageProps = {
  language: Language;
  page: PageName;
};

const mapUrl =
  "https://www.google.com/maps/search/Otto-Huber-Stra%C3%9Fe+45,+39012+Meran";
const phoneHref = "tel:+390473661012";
const vatNumber = "IT02481730212";

const routes: Record<Language, Record<PageName, string>> = {
  de: {
    home: "/",
    services: "/leistungen/",
    manualMedicine: "/leistungen/manuelle-medizin/",
    infiltrations: "/leistungen/infiltrationen/",
    practice: "/praxis/",
    about: "/dr-bertol/",
    contact: "/kontakt/",
    imprint: "/impressum/",
    privacy: "/datenschutz/",
  },
  it: {
    home: "/it/",
    services: "/it/prestazioni/",
    manualMedicine: "/it/prestazioni/medicina-manuale/",
    infiltrations: "/it/prestazioni/infiltrazioni/",
    practice: "/it/studio/",
    about: "/it/dr-bertol/",
    contact: "/it/contatto/",
    imprint: "/it/note-legali/",
    privacy: "/it/privacy/",
  },
};

// Pages outside the main navigation mark their parent entry as current.
const navParent: Partial<Record<PageName, PageName>> = {
  manualMedicine: "services",
  infiltrations: "services",
  practice: "contact",
};

const labels = {
  de: {
    menu: "Menü",
    close: "Schließen",
    home: "Start",
    services: "Leistungen",
    practice: "Praxis",
    about: "Dr. Bertol",
    contact: "Kontakt",
    manualMedicine: "Manuelle Medizin",
    infiltrations: "Infiltrationen",
    methods: "Schmerztherapie und Prävention durch:",
    specialty: "Facharzt für Orthopädie",
    appointment: "Termin über das Sekretariat",
    hours: "Keine festen Sprechzeiten, Termine nur nach Vereinbarung mit dem Sekretariat",
    call: "Sekretariat anrufen",
    map: "Karte öffnen",
    skip: "Zum Inhalt springen",
    photo: "Dr. Erich Bertol bei der orthopädischen Befundbesprechung",
    footer: "Praxis für konservative orthopädische Behandlung",
    imprint: "Impressum",
    privacy: "Datenschutz",
  },
  it: {
    menu: "Menu",
    close: "Chiudi",
    home: "Inizio",
    services: "Prestazioni",
    practice: "Studio",
    about: "Dr. Bertol",
    contact: "Contatti",
    manualMedicine: "Medicina manuale",
    infiltrations: "Infiltrazioni",
    methods: "Terapia del dolore e prevenzione mediante:",
    specialty: "Specialista in ortopedia",
    appointment: "Appuntamenti tramite segreteria",
    hours: "Nessun orario fisso di ricevimento, visite solo su appuntamento con la segreteria",
    call: "Chiama la segreteria",
    map: "Apri la mappa",
    skip: "Vai al contenuto",
    photo: "Dr. Erich Bertol durante la valutazione ortopedica",
    footer: "Studio di ortopedia conservativa",
    imprint: "Note legali",
    privacy: "Privacy",
  },
};

// Structured data for search engines. Only facts already shown on the site.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Physician",
  "@id": "https://www.drbertol.com/#praxis",
  name: "Dr. Erich Bertol",
  alternateName: "Praxis Dr. Erich Bertol",
  url: "https://www.drbertol.com/",
  image: "https://www.drbertol.com/dr-erich-bertol-hero.webp",
  medicalSpecialty: "Orthopedic",
  telephone: "+39 0473 661012",
  vatID: vatNumber,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Otto-Huber-Straße 45",
    postalCode: "39012",
    addressLocality: "Meran",
    addressRegion: "BZ",
    addressCountry: "IT",
  },
  hasMap: mapUrl,
  availableLanguage: ["de", "it"],
};

function StickyCta({ language }: Pick<PageProps, "language">) {
  const de = language === "de";
  return (
    <div className="sticky-cta" role="group" aria-label={de ? "Schnellkontakt" : "Contatto rapido"}>
      <a className="sticky-cta-call" href={phoneHref}>{de ? "Anrufen" : "Chiama"}</a>
      <a className="sticky-cta-route" href={mapUrl} target="_blank" rel="noreferrer">{de ? "Route" : "Percorso"}</a>
    </div>
  );
}

function Header({ language, page }: PageProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const text = labels[language];
  const navLabel = language === "de" ? "Hauptnavigation" : "Navigazione principale";
  const languageTarget = language === "de" ? "it" : "de";
  const languageLabel = language === "de" ? "IT" : "DE";
  const navItems: PageName[] = ["home", "services", "about"];
  const currentNav = navParent[page] ?? page;

  useEffect(() => {
    if (!menuOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    // Tapping anywhere outside the header closes the menu.
    function handlePointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <header className="site-header" ref={headerRef}>
      <a className="skip-link" href="#content">
        {text.skip}
      </a>
      <div className="header-inner">
        <a className="brand" href={routes[language].home}>
          <img src="/eb-monogram.png" alt="" width={320} height={131} />
          <span className="brand-copy">
            <strong>Dr. Erich Bertol</strong>
            <span>{text.specialty}</span>
          </span>
        </a>
        <nav className="desktop-nav" aria-label={navLabel}>
          {navItems.map((item) => (
            <a key={item} href={routes[language][item]} aria-current={currentNav === item ? "page" : undefined}>
              {text[item]}
            </a>
          ))}
          <a href={routes[language].contact} aria-current={currentNav === "contact" ? "page" : undefined}>
            {text.contact}
          </a>
          <a className="language-link" href={routes[languageTarget][page]} lang={languageTarget}>
            {languageLabel}
          </a>
        </nav>
        <a className="header-call" href={phoneHref} aria-label={`${text.call}: 0473 661012`}>
          <span className="header-call-number">0473 661012</span>
          <span className="header-call-label">{language === "de" ? "Anrufen" : "Chiama"}</span>
        </a>
        <button
          ref={menuButtonRef}
          className="menu-button"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? text.close : text.menu}
        </button>
      </div>
      <nav id="mobile-navigation" className="mobile-menu" data-open={menuOpen} aria-label={navLabel}>
        {navItems.map((item) => (
          <a
            key={item}
            href={routes[language][item]}
            aria-current={currentNav === item ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {text[item]}
          </a>
        ))}
        <a
          href={routes[language].contact}
          aria-current={currentNav === "contact" ? "page" : undefined}
          onClick={() => setMenuOpen(false)}
        >
          {text.contact}
        </a>
        <a className="language-mobile" href={routes[languageTarget][page]} lang={languageTarget}>
          {languageLabel}
        </a>
        <a className="mobile-menu-call" href={phoneHref} onClick={() => setMenuOpen(false)}>0473 661012</a>
        <p className="mobile-menu-address">Otto-Huber-Straße 45, 39012 {language === "de" ? "Meran" : "Merano"}</p>
      </nav>
    </header>
  );
}

function Footer({ language }: Pick<PageProps, "language">) {
  const de = language === "de";
  const text = labels[language];
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <strong>Dr. Erich Bertol</strong>
          <br />
          {text.footer}
          <br />
          {de ? "MwSt.-Nr." : "P. IVA"} {vatNumber}
        </div>
        <div>
          Otto-Huber-Straße 45, 39012 {de ? "Meran" : "Merano"}
          <br />
          <a href={phoneHref}>0473 661012</a>
        </div>
        <div className="footer-legal">
          <a href={routes[language].imprint}>{text.imprint}</a>
          <a href={routes[language].privacy}>{text.privacy}</a>
        </div>
      </div>
    </footer>
  );
}

function Portrait({ language }: Pick<PageProps, "language">) {
  return (
    <div className="hero-portrait">
      <img className="hero-photo" src="/dr-erich-bertol-hero.webp" width={1800} height={680} fetchPriority="high" alt={labels[language].photo} />
    </div>
  );
}

function WaitingRoomPhoto({ language, lazy = false }: Pick<PageProps, "language"> & { lazy?: boolean }) {
  return (
    <img
      className="practice-photo"
      src="/praxis-wartebereich.webp"
      width={1800}
      height={680}
      loading={lazy ? "lazy" : undefined}
      alt={language === "de" ? "Wartebereich der Praxis Dr. Erich Bertol" : "Sala d’attesa dello studio del Dr. Erich Bertol"}
    />
  );
}

function TreatmentList({ language }: Pick<PageProps, "language">) {
  const text = labels[language];
  return (
    <ul className="fact-list treatment-list">
      <li><a href={routes[language].manualMedicine}><strong>{text.manualMedicine}</strong></a></li>
      <li><a href={routes[language].infiltrations}><strong>{text.infiltrations}</strong></a></li>
    </ul>
  );
}

function Location({ language, variant = "dark" }: Pick<PageProps, "language"> & { variant?: "dark" | "light" }) {
  const de = language === "de";
  const text = labels[language];
  return (
    <section className={`location-block location-block--${variant}`} aria-labelledby="location-title">
      <h2 id="location-title">{de ? "Meran" : "Merano"}</h2>
      <p>
        Otto-Huber-Straße 45
        <br />
        39012 {de ? "Meran" : "Merano"}
      </p>
      <p>{text.hours}</p>
      <p>{language === "de" ? "Barrierefreier Zugang" : "Accesso senza barriere"}</p>
      <a className="button" href={mapUrl} target="_blank" rel="noreferrer">
        {text.map}
      </a>
    </section>
  );
}

function CallPanel({ language }: Pick<PageProps, "language">) {
  const de = language === "de";
  return (
    <section className="call-panel-section" aria-label={de ? "Termin vereinbaren" : "Fissare un appuntamento"}>
      <div className="contact-panel">
        <div>
          <h2>{de ? "Sekretariat" : "Segreteria"}</h2>
          <p>
            {de
              ? "Für Termine und organisatorische Fragen wenden Sie sich bitte telefonisch an das Sekretariat."
              : "Per appuntamenti e questioni organizzative, contattate telefonicamente la segreteria."}
          </p>
        </div>
        <a className="phone-link" href={phoneHref}>0473 661012</a>
      </div>
    </section>
  );
}

function Home({ language }: Pick<PageProps, "language">) {
  const de = language === "de";
  const text = labels[language];
  return (
    <>
      <section className="home-hero">
        <div>
          <img className="home-orthopedic-logo" src="/orthopedic-logo.png" alt="" width={283} height={260} />
          <h1>Dr. Erich Bertol</h1>
          <p className="home-hero-role">{de ? "Facharzt für Orthopädie · Meran" : "Specialista in ortopedia · Merano"}</p>
          <p className="intro-copy">
            {de
              ? "Konservative Behandlung ist die Alternative zur operativen Behandlung."
              : "Il trattamento conservativo è l’alternativa al trattamento chirurgico."}
          </p>
          <div className="home-call">
            {/* One call target: label and number together, so the number stays readable for landline callers. */}
            <a className="button button-accent home-call-button" href={phoneHref}>
              <span className="home-call-label">{text.call}</span>
              <span className="home-call-number">0473 661012</span>
            </a>
          </div>
          <p className="home-appointment">{text.appointment}</p>
          <p className="home-services-link">
            <a href={routes[language].services}>{text.services}</a>
          </p>
        </div>
        <Portrait language={language} />
      </section>
      <section className="home-experience" aria-label={de ? "Erfahrung" : "Esperienza"}>
        <ul className="experience-strip">
          <li>{de ? "Facharzt für Orthopädie seit 2002" : "Specialista in ortopedia dal 2002"}</li>
          <li>{de ? "2002–2006 Oberarzt der Orthopädie, Krankenhaus Meran" : "2002–2006 medico dirigente di ortopedia, ospedale di Merano"}</li>
          <li>{de ? "Eigene Praxis für konservative Orthopädie seit 2006" : "Studio di ortopedia conservativa dal 2006"}</li>
        </ul>
      </section>

      <section className="quiet-band">
        <div className="section two-column">
          <div>
            <h2>{text.methods}</h2>
          </div>
          <TreatmentList language={language} />
        </div>
      </section>

      <section className="section two-column">
        <WaitingRoomPhoto language={language} lazy />
        <Location language={language} />
      </section>
    </>
  );
}

function Services({ language }: Pick<PageProps, "language">) {
  const de = language === "de";
  const text = labels[language];
  const rows = de
    ? ["Abnutzung von Gelenken", "Nerveneinklemmungen durch Bandscheiben", "Blockaden an der Wirbelsäule"]
    : ["Usura delle articolazioni", "Compressioni nervose causate dai dischi intervertebrali", "Blocchi della colonna vertebrale"];
  return (
    <>
      <section className="page-intro">
        <h1>{de ? "Konservative Behandlung" : "Trattamento conservativo"}</h1>
        <p className="page-subtitle">{de ? "Prävention gegen / Behandlung von:" : "Prevenzione contro / trattamento di:"}</p>
      </section>
      <section className="page-grid single-column">
        <div className="service-list">
          {rows.map((name) => (
            <div className="service-row" key={name}>
              <strong>{name}</strong>
            </div>
          ))}
        </div>
      </section>
      <section className="page-grid single-column treatment-group">
        <div>
          <h2>{text.methods}</h2>
          <TreatmentList language={language} />
        </div>
      </section>
      <CallPanel language={language} />
    </>
  );
}

function Treatment({ language, page }: PageProps) {
  const de = language === "de";
  const text = labels[language];
  const isManualMedicine = page === "manualMedicine";
  const explanation = isManualMedicine
    ? de
      ? "Der Tastbefund führt zu einer Diagnose. Die therapeutische Mobilisation oder Manipulation kann der Diagnose folgen."
      : "Il reperto palpatorio porta a una diagnosi. La mobilizzazione o la manipolazione terapeutica può seguire la diagnosi."
    : de
      ? "Gezieltes Einbringen von Medikamenten am Bewegungsapparat."
      : "Somministrazione mirata di farmaci a livello dell’apparato locomotore.";
  return (
    <>
      <section className="page-intro">
        <p className="page-back">
          <a href={routes[language].services}>← {text.services}</a>
        </p>
        <h1>{isManualMedicine ? text.manualMedicine : text.infiltrations}</h1>
        <p className="intro-copy">{explanation}</p>
      </section>
      <CallPanel language={language} />
    </>
  );
}

function Practice({ language }: Pick<PageProps, "language">) {
  const de = language === "de";
  return (
    <>
      <section className="page-intro practice-intro">
        <div>
          <h1>{de ? "Direkt vor Ort." : "Direttamente sul posto."}</h1>
          <p className="intro-copy">
            {de
              ? "Die Praxis befindet sich in Meran. Termine werden über das Sekretariat vereinbart."
              : "Lo studio si trova a Merano. Gli appuntamenti vengono concordati tramite la segreteria."}
          </p>
        </div>
        <WaitingRoomPhoto language={language} />
      </section>
      <section className="page-grid single-column">
        <Location language={language} />
      </section>
      <CallPanel language={language} />
    </>
  );
}

function About({ language }: Pick<PageProps, "language">) {
  const de = language === "de";
  const items = de
    ? [
        ["1980", "Matura am Humanistischen Gymnasium Bozen."],
        ["1991", "Promotion an der Leopold-Franzens-Universität Innsbruck."],
        ["1992", "Zivildienst beim Roten Kreuz Bad Ischl (Oberösterreich)."],
        ["1992–1996", "Allgemeinmedizin: Turnusarzt am Landeskrankenhaus Schärding am Inn (Oberösterreich)."],
        ["1996–1997", "Mitarbeit am Orthopädischen Landeskrankenhaus Stolzalpe bei Prof. R. Graf (Steiermark)."],
        ["1997–1999", "Assistenzarzt für Orthopädie und Unfallchirurgie am Krankenhaus Meran bei Chefarzt Dr. H. Waldner (Südtirol)."],
        ["1999–2002", "Assistenzarzt Orthopädie I° an der Hessingklinik Augsburg bei Prof. Dr. Dr. Klaus Asmus Matzen (Bayern)."],
        ["2002", "Abschluss Facharzt für Orthopädie, Ärztekammer Wien."],
        ["2002–2006", "Oberarzt, Abteilung Orthopädie am Krankenhaus Meran; Schwerpunkt Wirbelsäulenchirurgie."],
        ["2006", "Niederlassung in einer Praxis für konservative Orthopädie in Plaus (Südtirol)."],
        ["2010", "Niederlassung in einer Praxis für konservative Orthopädie in Neumarkt (Südtirol)."],
        ["2017", "Hauptsitz in einer Praxis für konservative Orthopädie in Meran (Südtirol)."],
      ]
    : [
        ["1980", "Maturità al Liceo classico di Bolzano."],
        ["1991", "Laurea presso l’Università Leopold Franzens di Innsbruck."],
        ["1992", "Servizio civile presso la Croce Rossa di Bad Ischl (Alta Austria)."],
        ["1992–1996", "Medicina generale: medico tirocinante presso l’ospedale provinciale di Schärding am Inn (Alta Austria)."],
        ["1996–1997", "Collaborazione presso l’ospedale ortopedico provinciale Stolzalpe con il Prof. R. Graf (Stiria)."],
        ["1997–1999", "Medico assistente di ortopedia e traumatologia presso l’ospedale di Merano con il primario Dr. H. Waldner (Alto Adige)."],
        ["1999–2002", "Medico assistente di ortopedia I° presso la Hessingklinik di Augusta con il Prof. Dr. Dr. Klaus Asmus Matzen (Baviera)."],
        ["2002", "Specializzazione in ortopedia, Ordine dei medici di Vienna."],
        ["2002–2006", "Medico dirigente presso il reparto di ortopedia dell’ospedale di Merano; focus sulla chirurgia della colonna vertebrale."],
        ["2006", "Apertura di uno studio di ortopedia conservativa a Plaus (Alto Adige)."],
        ["2010", "Apertura di uno studio di ortopedia conservativa a Egna (Alto Adige)."],
        ["2017", "Sede principale dello studio di ortopedia conservativa a Merano (Alto Adige)."],
      ];
  return (
    <>
      <section className="page-intro about-intro">
        <div>
          <h1>Dr. Erich Bertol</h1>
          <p className="home-hero-role">{de ? "Facharzt für Orthopädie · Meran" : "Specialista in ortopedia · Merano"}</p>
          <p className="intro-copy">
            {de
              ? "Facharzt für Orthopädie seit 2002. Zuvor Oberarzt der Orthopädie am Krankenhaus Meran (2002–2006), eigene Praxis seit 2006."
              : "Specialista in ortopedia dal 2002. In precedenza medico dirigente di ortopedia all’ospedale di Merano (2002–2006), studio proprio dal 2006."}
          </p>
        </div>
        <Portrait language={language} />
      </section>
      <section className="page-grid single-column">
        <ol className="timeline">
          {items.map(([year, item]) => (
            <li key={year}>
              <time>{year}</time>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </section>
      <CallPanel language={language} />
    </>
  );
}

function Contact({ language }: Pick<PageProps, "language">) {
  const de = language === "de";
  return (
    <>
      <section className="page-intro contact-intro">
        <h1>{de ? "Termin nach Vereinbarung." : "Appuntamento su prenotazione."}</h1>
        <p className="intro-copy">
          {de
            ? "Für Termine und organisatorische Fragen wenden Sie sich bitte telefonisch an das Sekretariat."
            : "Per appuntamenti e questioni organizzative, contattate telefonicamente la segreteria."}
        </p>
      </section>
      <section className="page-grid contact-grid">
        <div>
          <div className="contact-panel">
            <div>
              <h2>{de ? "Sekretariat" : "Segreteria"}</h2>
            </div>
            <a className="phone-link" href={phoneHref}>0473 661012</a>
          </div>
        </div>
      </section>
      <section className="contact-practice quiet-band" aria-label={de ? "Praxis" : "Studio"}>
        <div className="section practice-contact-content">
          <div>
            <p className="intro-copy">
              {de
                ? "Die Praxis befindet sich in Meran. Termine werden über das Sekretariat vereinbart."
                : "Lo studio si trova a Merano. Gli appuntamenti vengono concordati tramite la segreteria."}
            </p>
          </div>
          {/* Not lazy: on phones this photo is the largest element of the first screen. */}
          <WaitingRoomPhoto language={language} />
        </div>
      </section>
      <section className="contact-location-section" aria-label={de ? "Standort" : "Sede"}>
        <div className="page-grid contact-grid">
          <div>
            <Location language={language} variant="light" />
          </div>
        </div>
      </section>
    </>
  );
}

function Legal({ language, page }: PageProps) {
  const de = language === "de";
  const isPrivacy = page === "privacy";
  const text = labels[language];

  if (isPrivacy) {
    return (
      <>
        <section className="page-intro legal-intro">
          <h1>{de ? "Datenschutz." : "Informativa sulla privacy."}</h1>
        </section>
        <section className="legal-content">
          <div className="legal-row">
            <h2>{de ? "Verantwortlicher" : "Titolare del trattamento"}</h2>
            <p>Dr. Erich Bertol<br />Otto-Huber-Straße 45<br />39012 {de ? "Meran" : "Merano"}<br />Tel. 0473 661012</p>
          </div>
          <div className="legal-row">
            <h2>{de ? "Daten auf dieser Website" : "Dati su questo sito"}</h2>
            <p>
              {de
                ? "Die Website enthält kein Kontaktformular, keine E-Mail-Adresse, keine Online-Terminbuchung und keine eingebettete Karte. Der Kartenbutton öffnet Google Maps erst nach einem Klick."
                : "Il sito non contiene moduli di contatto, indirizzi e-mail, prenotazioni online o mappe incorporate. Il pulsante della mappa apre Google Maps solo dopo un clic."}
            </p>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="page-intro legal-intro">
        <h1>{de ? "Angaben zur Praxis." : "Dati dello studio."}</h1>
      </section>
      <section className="legal-content">
        <div className="legal-row">
          <h2>{de ? "Verantwortlich für die Inhalte" : "Responsabile dei contenuti"}</h2>
          <p>Dr. Erich Bertol<br />{text.specialty}<br />Otto-Huber-Straße 45<br />39012 {de ? "Meran" : "Merano"}<br />Tel. 0473 661012</p>
        </div>
        <div className="legal-row">
          <h2>{de ? "Berufsbezeichnung" : "Titolo professionale"}</h2>
          <p>{text.specialty}</p>
        </div>
        <div className="legal-row">
          <h2>{de ? "MwSt.-Nummer" : "Partita IVA"}</h2>
          <p>{vatNumber}</p>
        </div>
      </section>
    </>
  );
}

export default function SitePage({ language, page }: PageProps) {
  let content;
  switch (page) {
    case "services": content = <Services language={language} />; break;
    case "manualMedicine":
    case "infiltrations": content = <Treatment language={language} page={page} />; break;
    case "practice": content = <Practice language={language} />; break;
    case "about": content = <About language={language} />; break;
    case "contact": content = <Contact language={language} />; break;
    case "imprint":
    case "privacy": content = <Legal language={language} page={page} />; break;
    default: content = <Home language={language} />;
  }

  return (
    <div className="site-root" lang={language}>
      <Header language={language} page={page} />
      <main id="content">{content}</main>
      <Footer language={language} />
      <StickyCta language={language} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </div>
  );
}
