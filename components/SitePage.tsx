// Server component: renders every page body, header and footer in both languages.
// Only the mobile menu (MobileMenu.tsx) runs in the browser.

import MobileMenu from "./MobileMenu";
import Todo from "./Todo";
import {
  accessFacts,
  address,
  addressLine,
  cityLine,
  navParent,
  phone,
  practice,
  routes,
  siteUrl,
  type Language,
  type PageName,
} from "./site";

type PageProps = {
  language: Language;
  page: PageName;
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
    hours: "Termine nach Vereinbarung. Das Sekretariat ist tagsüber telefonisch erreichbar, auch am Wochenende.",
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
    hours: "Visite su appuntamento. La segreteria è raggiungibile telefonicamente durante il giorno, anche nel fine settimana.",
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
  "@id": `${siteUrl}/#praxis`,
  name: practice.name,
  alternateName: "Praxis Dr. Erich Bertol",
  url: `${siteUrl}/`,
  image: `${siteUrl}/dr-erich-bertol-hero.webp`,
  logo: `${siteUrl}/eb-monogram.png`,
  // schema.org has no "Orthopedic" value; orthopaedics is MedicalSpecialty "Musculoskeletal".
  medicalSpecialty: "https://schema.org/Musculoskeletal",
  telephone: phone.international,
  vatID: practice.vatNumber,
  address: {
    "@type": "PostalAddress",
    streetAddress: address.street.de,
    postalCode: address.postalCode,
    addressLocality: address.city.de,
    addressRegion: address.region,
    addressCountry: address.country,
  },
  hasMap: practice.mapUrl,
  availableLanguage: ["de", "it"],
};

function StickyCta({ language }: Pick<PageProps, "language">) {
  const de = language === "de";
  return (
    <div className="sticky-cta" role="group" aria-label={de ? "Schnellkontakt" : "Contatto rapido"}>
      <a className="sticky-cta-call" href={phone.href}>{de ? "Anrufen" : "Chiama"}</a>
      <a className="sticky-cta-route" href={practice.mapUrl} target="_blank" rel="noreferrer">{de ? "Route" : "Percorso"}</a>
    </div>
  );
}

function Header({ language, page }: PageProps) {
  const text = labels[language];
  const navLabel = language === "de" ? "Hauptnavigation" : "Navigazione principale";
  const languageTarget: Language = language === "de" ? "it" : "de";
  const languageLabel = language === "de" ? "IT" : "DE";
  const navItems: PageName[] = ["home", "services", "about", "contact"];
  const currentNav = navParent[page] ?? page;
  const links = navItems.map((item) => ({
    href: routes[language][item],
    label: text[item],
    current: currentNav === item,
  }));

  return (
    <MobileMenu
      skipLabel={text.skip}
      menuLabel={text.menu}
      closeLabel={text.close}
      navLabel={navLabel}
      links={links}
      languageLink={{ href: routes[languageTarget][page], label: languageLabel, lang: languageTarget }}
      phone={phone}
      address={addressLine(language)}
    >
      <a className="brand" href={routes[language].home}>
        <img src="/eb-monogram.png" alt="" width={320} height={131} />
        <span className="brand-copy">
          <strong>{practice.name}</strong>
          <span>{text.specialty}</span>
        </span>
      </a>
      <nav className="desktop-nav" aria-label={navLabel}>
        {links.map((link) => (
          <a key={link.href} href={link.href} aria-current={link.current ? "page" : undefined}>
            {link.label}
          </a>
        ))}
        <a className="language-link" href={routes[languageTarget][page]} lang={languageTarget}>
          {languageLabel}
        </a>
      </nav>
      <a className="header-call" href={phone.href} aria-label={`${text.call}: ${phone.display}`}>
        <span className="header-call-number">{phone.display}</span>
        <span className="header-call-label">{language === "de" ? "Anrufen" : "Chiama"}</span>
      </a>
    </MobileMenu>
  );
}

function Footer({ language }: Pick<PageProps, "language">) {
  const de = language === "de";
  const text = labels[language];
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <strong>{practice.name}</strong>
          <br />
          {text.footer}
          <br />
          {de ? "MwSt.-Nr." : "P. IVA"} {practice.vatNumber}
        </div>
        <div>
          {addressLine(language)}
          <br />
          <a href={phone.href}>{phone.display}</a>
        </div>
        <div className="footer-legal">
          <a href={routes[language].imprint}>{text.imprint}</a>
          <a href={routes[language].privacy}>{text.privacy}</a>
        </div>
        {/* Tree logo: kept at Dr. Bertol's wish (24.12.2026), small and in the corner only. */}
        <img className="footer-orthopedic-logo" src="/orthopedic-logo.png" alt="" width={283} height={260} loading="lazy" />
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
      <h2 id="location-title">{address.city[language]}</h2>
      <p>
        {address.street[language]}
        <br />
        {cityLine(language)}
      </p>
      <ul className="location-facts">
        {accessFacts(language).map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>
      <p>{text.hours}</p>
      <a className="button" href={practice.mapUrl} target="_blank" rel="noreferrer">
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
              : "Per appuntamenti e questioni organizzative si rivolga telefonicamente alla segreteria."}
          </p>
        </div>
        <a className="phone-link" href={phone.href}>{phone.display}</a>
      </div>
    </section>
  );
}

// Draft for Etappe 4 ("Der Befund"). Texts: outputs/texte-umbau-de-it.md, answers from
// Dr. Bertol of 24.12.2026 worked in. Every <Todo> is an answer still missing from him.
// The statement (home-statement) is a proposal and still needs his approval (F20).
function Home({ language }: Pick<PageProps, "language">) {
  const de = language === "de";
  const text = labels[language];
  const experience: [string, string][] = de
    ? [
        ["seit 2002", "Facharzt für Orthopädie"],
        ["2002–2006", "Oberarzt der Orthopädie, Krankenhaus Meran"],
        ["seit 2006", "Eigene Praxis für konservative Orthopädie"],
      ]
    : [
        ["dal 2002", "Specialista in ortopedia"],
        ["2002–2006", "Medico dirigente di ortopedia, ospedale di Merano"],
        ["dal 2006", "Studio di ortopedia conservativa"],
      ];
  // Named by Dr. Bertol (24.12.2026): joints, spine, neck, knees, elbows, shoulders and more.
  // Ordered head to foot. No sentence per region: he gave none (F16 dropped).
  const regions = de
    ? ["Wirbelsäule", "Nacken", "Schulter", "Ellenbogen", "Knie"]
    : ["Colonna vertebrale", "Collo", "Spalla", "Gomito", "Ginocchio"];
  const methods = [
    {
      href: routes[language].manualMedicine,
      name: text.manualMedicine,
      body: de
        ? "Der Tastbefund führt zu einer Diagnose. Die therapeutische Mobilisation oder Manipulation kann der Diagnose folgen."
        : "Il reperto palpatorio porta a una diagnosi. La mobilizzazione o la manipolazione terapeutica può seguire la diagnosi.",
    },
    {
      href: routes[language].infiltrations,
      name: text.infiltrations,
      body: de
        ? "Gezieltes Einbringen von Medikamenten am Bewegungsapparat."
        : "Somministrazione mirata di farmaci a livello dell’apparato locomotore.",
    },
  ];

  return (
    <>
      <section className="home-hero">
        <div>
          <h1>{practice.name}</h1>
          <p className="home-hero-role">{de ? "Facharzt für Orthopädie · Meran" : "Specialista in ortopedia · Merano"}</p>
          <p className="home-statement">
            {de
              ? "Orthopädische Visite und konservative Behandlung von Wirbelsäule und Gelenken."
              : "Visita ortopedica e trattamento conservativo della colonna vertebrale e delle articolazioni."}
          </p>
          <p className="home-lead">
            {de
              ? "Die Praxis untersucht und behandelt Beschwerden des Bewegungsapparats konservativ, also ohne Operation."
              : "Lo studio visita e tratta i disturbi dell’apparato locomotore in modo conservativo, cioè senza intervento chirurgico."}
          </p>
          <div className="home-call">
            {/* One call target: label and number together, so the number stays readable for landline callers. */}
            <a className="button button-accent home-call-button" href={phone.href}>
              <span className="home-call-label">{text.call}</span>
              <span className="home-call-number">{phone.display}</span>
            </a>
          </div>
          <p className="home-appointment">
            {de
              ? "Termin über das Sekretariat, tagsüber auch am Wochenende erreichbar."
              : "Appuntamenti tramite la segreteria, raggiungibile di giorno anche nel fine settimana."}
          </p>
        </div>
        <Portrait language={language} />
      </section>

      <section className="home-experience" aria-label={de ? "Erfahrung" : "Esperienza"}>
        <ul className="experience-list">
          {experience.map(([when, what]) => (
            <li key={when}>
              <span className="experience-when">{when}</span>
              <span className="experience-what">{what}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section home-regions" aria-labelledby="regions-title">
        <h2 id="regions-title">{de ? "Behandlungsschwerpunkte" : "Ambiti di trattamento"}</h2>
        <p className="regions-lead">
          {de
            ? "Dr. Bertol untersucht und behandelt vor allem Gelenke und die Wirbelsäule:"
            : "Il Dr. Bertol visita e tratta soprattutto le articolazioni e la colonna vertebrale:"}
        </p>
        <ul className="region-list">
          {regions.map((region) => (
            <li key={region}>{region}</li>
          ))}
        </ul>
        <p className="regions-more">
          {de ? "und viele weitere Gelenke und Körperregionen." : "e molte altre articolazioni e parti del corpo."}
        </p>
      </section>

      <section className="quiet-band">
        <div className="section home-visit">
          <div aria-labelledby="visit-title" role="group">
            <h2 id="visit-title">{de ? "Ihr erster Termin" : "La prima visita"}</h2>
            <dl className="visit-list">
              <div>
                <dt>{de ? "Termin" : "Appuntamento"}</dt>
                <dd>
                  {de ? "Telefonisch über das Sekretariat, " : "Telefonicamente tramite la segreteria, "}
                  <a href={phone.href}>{phone.display}</a>
                  {de ? ", tagsüber auch am Wochenende erreichbar" : ", raggiungibile di giorno anche nel fine settimana"}
                </dd>
              </div>
              <div>
                <dt>{de ? "Überweisung" : "Impegnativa"}</dt>
                <dd><Todo q="F3">{de ? "nötig, nicht nötig oder je nach Fall" : "necessaria o no"}</Todo></dd>
              </div>
              <div>
                <dt>{de ? "Bitte mitbringen" : "Porti con sé"}</dt>
                <dd><Todo q="F4">{de ? "Befunde, Bilder, Medikamentenliste …" : "referti, immagini, elenco farmaci …"}</Todo></dd>
              </div>
              <div>
                <dt>{de ? "Rechnung" : "Fattura"}</dt>
                <dd>
                  {de
                    ? "Für jede Zahlung erhalten Sie eine Rechnung, direkt in der Praxis oder per Post nach Hause."
                    : "Per ogni pagamento riceve una fattura, direttamente in studio o per posta a casa."}
                </dd>
              </div>
              <div>
                <dt>{de ? "Sprachen" : "Lingue"}</dt>
                <dd><Todo q="F6">{de ? "Deutsch, Italienisch …" : "tedesco, italiano …"}</Todo></dd>
              </div>
            </dl>
          </div>
          <div aria-labelledby="methods-title" role="group">
            <h2 id="methods-title">{de ? "Behandlungsmethoden" : "Metodi di trattamento"}</h2>
            <ul className="method-list">
              {methods.map((method) => (
                <li key={method.href}>
                  <a href={method.href}>{method.name}</a>
                  <p>{method.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="home-location" aria-labelledby="location-title">
        <div className="home-location-inner">
          <WaitingRoomPhoto language={language} lazy />
          <div className="home-location-text">
            <h2 id="location-title">{address.city[language]}</h2>
            <p className="home-location-address">
              {address.street[language]}
              <br />
              {cityLine(language)}
            </p>
            <ul className="home-location-facts">
              {accessFacts(language).map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
              <li>{text.hours}</li>
            </ul>
            <a className="button button-on-dark" href={practice.mapUrl} target="_blank" rel="noreferrer">
              {text.map}
            </a>
          </div>
        </div>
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
          <h1>{practice.name}</h1>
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
              {/* A single year is a valid <time>; a range like "1992–1996" is not, so it stays text. */}
              {/^\d{4}$/.test(year) ? (
                <time className="timeline-year" dateTime={year}>{year}</time>
              ) : (
                <span className="timeline-year">{year}</span>
              )}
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
            : "Per appuntamenti e questioni organizzative si rivolga telefonicamente alla segreteria."}
        </p>
      </section>
      <section className="page-grid contact-grid">
        <div>
          <div className="contact-panel">
            <div>
              <h2>{de ? "Sekretariat" : "Segreteria"}</h2>
            </div>
            <div>
              <a className="phone-link" href={phone.href}>{phone.display}</a>
              {/* For guests dialling from a foreign phone: the national number alone fails there. */}
              <p className="phone-international">
                {de ? "Aus dem Ausland: " : "Dall’estero: "}
                {phone.international}
              </p>
            </div>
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
            <p>Dr. Erich Bertol<br />{address.street[language]}<br />{cityLine(language)}<br />Tel. {phone.display}</p>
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
          <p>Dr. Erich Bertol<br />{text.specialty}<br />{address.street[language]}<br />{cityLine(language)}<br />Tel. {phone.display}</p>
        </div>
        <div className="legal-row">
          <h2>{de ? "Berufsbezeichnung" : "Titolo professionale"}</h2>
          <p>{text.specialty}</p>
        </div>
        <div className="legal-row">
          <h2>{de ? "MwSt.-Nummer" : "Partita IVA"}</h2>
          <p>{practice.vatNumber}</p>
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
    <div className="site-root">
      <Header language={language} page={page} />
      <main id="content">{content}</main>
      <Footer language={language} />
      <StickyCta language={language} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </div>
  );
}
