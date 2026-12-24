// Server component: renders every page body, header and footer in both languages.
// Only the mobile menu (MobileMenu.tsx) runs in the browser.
//
// Layout (Etappe 4, "Der Befund"): a 12-column grid (.grid inside .wrap). Section
// headings sit in columns 1–4 (.sec-head), their content in 5–12 (.sec-body), on
// every page the same left edge. Sections are told apart by surface (.band,
// .band--stone, .band--dark), not by rules.

import type { ReactNode } from "react";
import MobileMenu from "./MobileMenu";
import Todo from "./Todo";
import {
  accessFacts,
  address,
  addressLine,
  anchorHref,
  anchors,
  cityLine,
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
type LangProps = Pick<PageProps, "language">;

const labels = {
  de: {
    menu: "Menü",
    close: "Schließen",
    home: "Start",
    services: "Leistungen",
    about: "Dr. Bertol",
    contact: "Kontakt",
    manualMedicine: "Manuelle Medizin",
    infiltrations: "Infiltrationen",
    specialty: "Facharzt für Orthopädie",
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
    about: "Dr. Bertol",
    contact: "Contatti",
    manualMedicine: "Medicina manuale",
    infiltrations: "Infiltrazioni",
    specialty: "Specialista in ortopedia",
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

// Copy used on more than one page. Medical content only as confirmed by Dr. Bertol.
const copy = {
  de: {
    lead: "Die Praxis untersucht und behandelt Beschwerden des Bewegungsapparats konservativ, also ohne Operation.",
    appointment: "Termine vereinbaren Sie telefonisch über das Sekretariat. Es ist tagsüber erreichbar, auch am Wochenende.",
    // \u00AD: soft hyphen. Long German titles in the narrow heading column break there.
    regionsTitle: "Behandlungs\u00ADschwerpunkte",
    regionsLead: "Dr. Bertol untersucht und behandelt vor allem Gelenke und die Wirbelsäule:",
    // Named by Dr. Bertol (24.12.2026), ordered head to foot. No sentence per region (F16 dropped).
    regions: ["Wirbelsäule", "Nacken", "Schulter", "Ellenbogen", "Knie"],
    regionsMore: "und viele weitere Gelenke und Körperregionen.",
    methodsTitle: "Behandlungs\u00ADmethoden",
    manualMedicine: "Der Tastbefund führt zu einer Diagnose. Die therapeutische Mobilisation oder Manipulation kann der Diagnose folgen.",
    infiltrations: "Gezieltes Einbringen von Medikamenten am Bewegungsapparat.",
    accessTitle: "Anfahrt",
  },
  it: {
    lead: "Lo studio visita e tratta i disturbi dell’apparato locomotore in modo conservativo, cioè senza intervento chirurgico.",
    appointment: "Per un appuntamento si rivolga telefonicamente alla segreteria, raggiungibile durante il giorno, anche nel fine settimana.",
    regionsTitle: "Ambiti di trattamento",
    regionsLead: "Il Dr. Bertol visita e tratta soprattutto le articolazioni e la colonna vertebrale:",
    regions: ["Colonna vertebrale", "Collo", "Spalla", "Gomito", "Ginocchio"],
    regionsMore: "e molte altre articolazioni e parti del corpo.",
    methodsTitle: "Metodi di trattamento",
    manualMedicine: "Il reperto palpatorio porta a una diagnosi. La mobilizzazione o la manipolazione terapeutica può seguire la diagnosi.",
    infiltrations: "Somministrazione mirata di farmaci a livello dell’apparato locomotore.",
    accessTitle: "Come arrivare",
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

function StickyCta({ language }: LangProps) {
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
  const links = navItems.map((item) => ({
    href: routes[language][item],
    label: text[item as keyof typeof text],
    current: page === item,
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

// Closing gesture: the name large across the page, the mandatory details below.
function Footer({ language }: LangProps) {
  const de = language === "de";
  const text = labels[language];
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="footer-name">{practice.name}</p>
        <div className="grid footer-grid">
          <p className="footer-practice">
            {text.footer}
            <br />
            {de ? "MwSt.-Nr." : "P. IVA"} {practice.vatNumber}
          </p>
          <p className="footer-address">
            {addressLine(language)}
            <br />
            <a href={phone.href}>{phone.display}</a>
          </p>
          <div className="footer-legal">
            <a href={routes[language].imprint}>{text.imprint}</a>
            <a href={routes[language].privacy}>{text.privacy}</a>
            {/* Tree logo: kept at Dr. Bertol's wish (24.12.2026), small and in the corner only. */}
            <img className="footer-orthopedic-logo" src="/orthopedic-logo.png" alt="" width={283} height={260} loading="lazy" />
          </div>
        </div>
      </div>
    </footer>
  );
}

// Interim portrait until the photo shoot (etappe-3/4-fototermin.md): the 4:5 crop
// of the wide photo keeps the blurred monitor out of the frame.
function Portrait({ language, priority = false }: LangProps & { priority?: boolean }) {
  return (
    <img
      className="portrait-photo"
      src="/dr-erich-bertol-hero.webp"
      width={1800}
      height={680}
      fetchPriority={priority ? "high" : undefined}
      loading={priority ? undefined : "lazy"}
      alt={labels[language].photo}
    />
  );
}

function WaitingRoomPhoto({ language, lazy = false }: LangProps & { lazy?: boolean }) {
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

/** Section with the heading in columns 1–4 and the content in 5–12. */
function Band({
  id,
  title,
  tone,
  headingId,
  aside,
  children,
}: {
  id?: string;
  title: string;
  tone?: "stone" | "dark";
  headingId: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`band${tone ? ` band--${tone}` : ""}`} aria-labelledby={headingId}>
      <div className="wrap grid">
        <div className="sec-head">
          <h2 id={headingId}>{title}</h2>
          {aside}
        </div>
        <div className="sec-body">{children}</div>
      </div>
    </section>
  );
}

function Regions({ language }: LangProps) {
  const c = copy[language];
  return (
    <Band title={c.regionsTitle} headingId="regions-title">
      <p className="lead">{c.regionsLead}</p>
      <ul className="region-list">
        {c.regions.map((region) => (
          <li key={region}>{region}</li>
        ))}
      </ul>
      <p className="regions-more">{c.regionsMore}</p>
    </Band>
  );
}

/** Address, how to get there, hours and the map link. Used on the home and contact pages. */
function AccessDetails({ language, more = false, hours = true }: LangProps & { more?: boolean; hours?: boolean }) {
  const text = labels[language];
  return (
    <>
      <p className="access-address">
        {address.street[language]}
        <br />
        {cityLine(language)}
      </p>
      <ul className="access-facts">
        {accessFacts(language).map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>
      {hours && <p className="access-hours">{text.hours}</p>}
      <div className="button-row">
        <a className="button button-on-dark" href={practice.mapUrl} target="_blank" rel="noreferrer">
          {text.map}
        </a>
        {more && (
          <a className="text-link text-link--on-dark" href={anchorHref(language, "contact", "access")}>
            {language === "de" ? "Kontakt und Anfahrt" : "Contatti e come arrivare"}
          </a>
        )}
      </div>
    </>
  );
}

function CallPanel({ language }: LangProps) {
  const de = language === "de";
  return (
    <Band title={de ? "Termin" : "Appuntamento"} headingId="call-title">
      <p className="lead">{copy[language].appointment}</p>
      <a className="phone-link" href={phone.href}>{phone.display}</a>
    </Band>
  );
}

// Answers from Dr. Bertol of 24.12.2026 worked in (outputs/etappe-3/1-gespraech-dr-bertol.md).
// Every <Todo> is an answer still missing from him; production builds fail on them.
function Home({ language }: LangProps) {
  const de = language === "de";
  const text = labels[language];
  const c = copy[language];
  const methods = [
    { anchor: "manualMedicine" as const, name: text.manualMedicine, body: c.manualMedicine },
    { anchor: "infiltrations" as const, name: text.infiltrations, body: c.infiltrations },
  ];

  return (
    <>
      <section className="hero">
        <div className="wrap grid">
          <div className="hero-text">
            <p className="eyebrow">
              <strong>{practice.name}</strong> · {de ? "Facharzt für Orthopädie · Meran" : "Specialista in ortopedia · Merano"}
            </p>
            {/* Kernsatz: Jakob's proposal of 24.12.2026, awaiting Dr. Bertol's approval (F20). */}
            <h1>
              <Todo q="F20" quiet>
                {de
                  ? "Orthopädische Visite und konservative Behandlung von Wirbelsäule und Gelenken."
                  : "Visita ortopedica e trattamento conservativo della colonna vertebrale e delle articolazioni."}
              </Todo>
            </h1>
            <p className="lead hero-lead">{c.lead}</p>
            {/* One call target: label and number together, so the number stays readable for landline callers. */}
            <a className="button button-accent home-call-button" href={phone.href}>
              <span className="home-call-label">{text.call}</span>
              <span className="home-call-number">{phone.display}</span>
            </a>
            <p className="hero-note">
              {de ? "Tagsüber erreichbar, auch am Wochenende." : "Raggiungibile durante il giorno, anche nel fine settimana."}
            </p>
          </div>
          <div className="hero-portrait">
            <Portrait language={language} priority />
          </div>
        </div>
      </section>

      {/* Experience as one set sentence: dates and houses from the CV, no claims. */}
      <section className="band" aria-label={de ? "Erfahrung" : "Esperienza"}>
        <div className="wrap grid">
          <p className="set-sentence experience-sentence">
            {de
              ? "Facharzt für Orthopädie seit 2002. Von 2002 bis 2006 Oberarzt der Orthopädie am Krankenhaus Meran, seit 2006 in eigener Praxis für konservative Orthopädie."
              : "Specialista in ortopedia dal 2002. Dal 2002 al 2006 medico dirigente di ortopedia all’ospedale di Merano, dal 2006 nel proprio studio di ortopedia conservativa."}
          </p>
          <p className="set-sentence-link">
            <a className="text-link" href={routes[language].about}>{de ? "Werdegang" : "Percorso professionale"}</a>
          </p>
        </div>
      </section>

      <Regions language={language} />

      <Band title={de ? "Ihr erster Termin" : "La prima visita"} tone="stone" headingId="visit-title">
        <dl className="visit-list">
          <div>
            <dt>{de ? "Termin" : "Appuntamento"}</dt>
            <dd>
              {de ? "Telefonisch über das Sekretariat, " : "Telefonicamente tramite la segreteria, "}
              <a href={phone.href}>{phone.display}</a>
              {de ? ". Tagsüber erreichbar, auch am Wochenende." : ". Raggiungibile durante il giorno, anche nel fine settimana."}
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
      </Band>

      <Band title={c.methodsTitle} headingId="methods-title">
        <ul className="method-list">
          {methods.map((method) => (
            <li key={method.anchor}>
              <h3>
                <a href={anchorHref(language, "services", method.anchor)}>{method.name}</a>
              </h3>
              <p>{method.body}</p>
            </li>
          ))}
        </ul>
        <p className="band-more">
          <a className="text-link" href={routes[language].services}>{de ? "Alle Leistungen" : "Tutte le prestazioni"}</a>
        </p>
      </Band>

      <section className="band band--dark" aria-labelledby="access-title">
        <div className="wrap grid">
          <div className="access-photo">
            <WaitingRoomPhoto language={language} lazy />
          </div>
          <div className="access-text">
            <h2 id="access-title">{c.accessTitle}</h2>
            <AccessDetails language={language} more />
          </div>
        </div>
      </section>
    </>
  );
}

function PageIntro({ title, lead, eyebrow }: { title: string; lead?: string; eyebrow?: string }) {
  return (
    <section className="page-intro">
      <div className="wrap grid">
        <div className="page-intro-text">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
        </div>
      </div>
    </section>
  );
}

function Services({ language }: LangProps) {
  const de = language === "de";
  const text = labels[language];
  const c = copy[language];
  const complaints = de
    ? ["Abnutzung von Gelenken", "Nerveneinklemmungen durch Bandscheiben", "Blockaden an der Wirbelsäule"]
    : ["Usura delle articolazioni", "Compressioni nervose causate dai dischi intervertebrali", "Blocchi della colonna vertebrale"];
  const methods = [
    { anchor: "manualMedicine" as const, name: text.manualMedicine, body: c.manualMedicine },
    { anchor: "infiltrations" as const, name: text.infiltrations, body: c.infiltrations },
  ];
  return (
    <>
      <PageIntro title={de ? "Konservative Behandlung" : "Trattamento conservativo"} lead={c.lead} />
      <Regions language={language} />
      <Band title={de ? "Prävention und Behandlung" : "Prevenzione e trattamento"} tone="stone" headingId="complaints-title">
        <ul className="complaint-list">
          {complaints.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </Band>
      <Band title={c.methodsTitle} headingId="methods-title">
        <div className="method-list">
          {methods.map((method) => (
            <article key={method.anchor} id={anchors[language][method.anchor]} className="method" aria-labelledby={`${method.anchor}-title`}>
              <h3 id={`${method.anchor}-title`}>{method.name}</h3>
              <p>{method.body}</p>
            </article>
          ))}
        </div>
      </Band>
      <CallPanel language={language} />
    </>
  );
}

// "Split stage": on wide screens the portrait stays in view (position: sticky,
// layout only) while the CV runs past in three chapters.
function About({ language }: LangProps) {
  const de = language === "de";
  const chapters: { title: string; items: [string, string][] }[] = de
    ? [
        {
          title: "Ausbildung",
          items: [
            ["1980", "Matura am Humanistischen Gymnasium Bozen."],
            ["1991", "Promotion an der Leopold-Franzens-Universität Innsbruck."],
            ["1992", "Zivildienst beim Roten Kreuz Bad Ischl (Oberösterreich)."],
            ["1992–1996", "Allgemeinmedizin: Turnusarzt am Landeskrankenhaus Schärding am Inn (Oberösterreich)."],
          ],
        },
        {
          title: "Klinik",
          items: [
            ["1996–1997", "Mitarbeit am Orthopädischen Landeskrankenhaus Stolzalpe bei Prof. R. Graf (Steiermark)."],
            ["1997–1999", "Assistenzarzt für Orthopädie und Unfallchirurgie am Krankenhaus Meran bei Chefarzt Dr. H. Waldner (Südtirol)."],
            ["1999–2002", "Assistenzarzt Orthopädie I° an der Hessingklinik Augsburg bei Prof. Dr. Dr. Klaus Asmus Matzen (Bayern)."],
            ["2002", "Abschluss Facharzt für Orthopädie, Ärztekammer Wien."],
            ["2002–2006", "Oberarzt, Abteilung Orthopädie am Krankenhaus Meran; Schwerpunkt Wirbelsäulenchirurgie."],
          ],
        },
        {
          title: "Eigene Praxis",
          items: [
            ["2006", "Niederlassung in einer Praxis für konservative Orthopädie in Plaus (Südtirol)."],
            ["2010", "Niederlassung in einer Praxis für konservative Orthopädie in Neumarkt (Südtirol)."],
            ["2017", "Hauptsitz in einer Praxis für konservative Orthopädie in Meran (Südtirol)."],
          ],
        },
      ]
    : [
        {
          title: "Formazione",
          items: [
            ["1980", "Maturità al Liceo classico di Bolzano."],
            ["1991", "Laurea presso l’Università Leopold Franzens di Innsbruck."],
            ["1992", "Servizio civile presso la Croce Rossa di Bad Ischl (Alta Austria)."],
            ["1992–1996", "Medicina generale: medico tirocinante presso l’ospedale provinciale di Schärding am Inn (Alta Austria)."],
          ],
        },
        {
          title: "Ospedale",
          items: [
            ["1996–1997", "Collaborazione presso l’ospedale ortopedico provinciale Stolzalpe con il Prof. R. Graf (Stiria)."],
            ["1997–1999", "Medico assistente di ortopedia e traumatologia presso l’ospedale di Merano con il primario Dr. H. Waldner (Alto Adige)."],
            ["1999–2002", "Medico assistente di ortopedia I° presso la Hessingklinik di Augusta con il Prof. Dr. Dr. Klaus Asmus Matzen (Baviera)."],
            ["2002", "Specializzazione in ortopedia, Ordine dei medici di Vienna."],
            ["2002–2006", "Medico dirigente presso il reparto di ortopedia dell’ospedale di Merano; focus sulla chirurgia della colonna vertebrale."],
          ],
        },
        {
          title: "Studio proprio",
          items: [
            ["2006", "Apertura di uno studio di ortopedia conservativa a Plaus (Alto Adige)."],
            ["2010", "Apertura di uno studio di ortopedia conservativa a Egna (Alto Adige)."],
            ["2017", "Sede principale dello studio di ortopedia conservativa a Merano (Alto Adige)."],
          ],
        },
      ];
  return (
    <>
      <section className="about">
        <div className="wrap grid">
          <div className="about-stage">
            <Portrait language={language} priority />
          </div>
          <div className="about-body">
            <p className="eyebrow">{de ? "Facharzt für Orthopädie · Meran" : "Specialista in ortopedia · Merano"}</p>
            <h1>{practice.name}</h1>
            <p className="set-sentence about-sentence">
              {de
                ? "Facharzt für Orthopädie seit 2002. Zuvor Oberarzt der Orthopädie am Krankenhaus Meran (2002–2006), eigene Praxis seit 2006."
                : "Specialista in ortopedia dal 2002. In precedenza medico dirigente di ortopedia all’ospedale di Merano (2002–2006), studio proprio dal 2006."}
            </p>
            {chapters.map((chapter, index) => (
              <section className="cv-chapter" key={chapter.title} aria-labelledby={`cv-${index}`}>
                <h2 id={`cv-${index}`}>{chapter.title}</h2>
                <ol className="cv-list">
                  {chapter.items.map(([year, item]) => (
                    <li key={year + item}>
                      {/* A single year is a valid <time>; a range like "1992–1996" is not, so it stays text. */}
                      {/^\d{4}$/.test(year) ? (
                        <time className="cv-year" dateTime={year}>{year}</time>
                      ) : (
                        <span className="cv-year">{year}</span>
                      )}
                      <p>{item}</p>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </div>
      </section>
      <CallPanel language={language} />
    </>
  );
}

function Contact({ language }: LangProps) {
  const de = language === "de";
  const c = copy[language];
  return (
    <>
      <PageIntro
        title={de ? "Kontakt und Anfahrt" : "Contatti e come arrivare"}
        lead={de ? "Termine nach Vereinbarung, telefonisch über das Sekretariat." : "Visite su appuntamento, telefonicamente tramite la segreteria."}
      />
      <Band title={de ? "Sekretariat" : "Segreteria"} headingId="phone-title">
        <a className="phone-link phone-link--large" href={phone.href}>{phone.display}</a>
        {/* For guests dialling from a foreign phone: the national number alone fails there. */}
        <p className="phone-international">
          {de ? "Aus dem Ausland: " : "Dall’estero: "}
          {phone.international}
        </p>
        <p>{de ? "Tagsüber erreichbar, auch am Wochenende." : "Raggiungibile durante il giorno, anche nel fine settimana."}</p>
      </Band>
      <section id={anchors[language].access} className="band band--dark" aria-labelledby="access-title">
        <div className="wrap grid">
          <div className="access-text access-text--first">
            <h2 id="access-title">{c.accessTitle}</h2>
            <AccessDetails language={language} hours={false} />
          </div>
          <div className="access-photo access-photo--last">
            <WaitingRoomPhoto language={language} lazy />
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

  const rows: [string, ReactNode][] = isPrivacy
    ? [
        [
          de ? "Verantwortlicher" : "Titolare del trattamento",
          <>Dr. Erich Bertol<br />{address.street[language]}<br />{cityLine(language)}<br />Tel. {phone.display}</>,
        ],
        [
          de ? "Daten auf dieser Website" : "Dati su questo sito",
          de
            ? "Die Website enthält kein Kontaktformular, keine E-Mail-Adresse, keine Online-Terminbuchung und keine eingebettete Karte. Der Kartenbutton öffnet Google Maps erst nach einem Klick."
            : "Il sito non contiene moduli di contatto, indirizzi e-mail, prenotazioni online o mappe incorporate. Il pulsante della mappa apre Google Maps solo dopo un clic.",
        ],
      ]
    : [
        [
          de ? "Verantwortlich für die Inhalte" : "Responsabile dei contenuti",
          <>Dr. Erich Bertol<br />{text.specialty}<br />{address.street[language]}<br />{cityLine(language)}<br />Tel. {phone.display}</>,
        ],
        [de ? "Berufsbezeichnung" : "Titolo professionale", text.specialty],
        [de ? "MwSt.-Nummer" : "Partita IVA", practice.vatNumber],
      ];

  return (
    <>
      <PageIntro
        title={isPrivacy ? (de ? "Datenschutz" : "Informativa sulla privacy") : de ? "Angaben zur Praxis" : "Dati dello studio"}
      />
      <section className="legal-content">
        <div className="wrap grid">
          {rows.map(([title, body]) => (
            <div className="legal-row" key={title}>
              <h2>{title}</h2>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default function SitePage({ language, page }: PageProps) {
  let content;
  switch (page) {
    case "services": content = <Services language={language} />; break;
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
