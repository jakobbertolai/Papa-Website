import type { Metadata } from "next";
import { address, phone, routes, siteUrl, type Language, type PageName } from "./site";

// Per-page <title>, description, Open Graph, canonical and hreflang links.
// Routes and practice data come from site.ts.

const tel = phone.display;

const titles: Record<Language, Record<PageName, string>> = {
  de: {
    home: "Facharzt für Orthopädie Meran – Dr. Erich Bertol",
    services: "Leistungen – Dr. Erich Bertol, Orthopädie Meran",
    about: "Dr. Erich Bertol – Facharzt für Orthopädie",
    contact: "Kontakt und Anfahrt – Praxis Dr. Erich Bertol, Meran",
    imprint: "Impressum – Dr. Erich Bertol",
    privacy: "Datenschutz – Dr. Erich Bertol",
  },
  it: {
    home: "Ortopedico Merano – Dr. Erich Bertol, specialista in ortopedia",
    services: "Prestazioni – Dr. Erich Bertol, ortopedia Merano",
    about: "Dr. Erich Bertol – Specialista in ortopedia",
    contact: "Contatti e come arrivare – Studio Dr. Erich Bertol, Merano",
    imprint: "Note legali – Dr. Erich Bertol",
    privacy: "Privacy – Dr. Erich Bertol",
  },
};

const descriptions: Record<Language, Record<PageName, string>> = {
  de: {
    home: `Facharzt für Orthopädie in Meran (Burggrafenamt): Praxis von Dr. Erich Bertol für konservative Orthopädie. Termine telefonisch über das Sekretariat: ${tel}.`,
    services: `Konservative Orthopädie in Meran: Behandlungsschwerpunkte und Methoden (Manuelle Medizin, Infiltrationen) der Praxis Dr. Erich Bertol. Termine über das Sekretariat: ${tel}.`,
    about: "Werdegang von Dr. Erich Bertol, Facharzt für Orthopädie in Meran.",
    contact: `Praxis Dr. Erich Bertol, ${address.street.de}, Meran: Erdgeschoss, Parken an der Praxis. Termine telefonisch über das Sekretariat: ${tel}.`,
    imprint: "Impressum der Praxis Dr. Erich Bertol, Meran.",
    privacy: "Datenschutzhinweise der Praxis Dr. Erich Bertol, Meran.",
  },
  it: {
    home: `Ortopedico a Merano (Burgraviato): studio di ortopedia conservativa del Dr. Erich Bertol, specialista in ortopedia. Appuntamenti telefonici tramite la segreteria: ${tel}.`,
    services: `Ortopedia conservativa a Merano: ambiti e metodi di trattamento (medicina manuale, infiltrazioni) dello studio del Dr. Erich Bertol. Appuntamenti tramite la segreteria: ${tel}.`,
    about: "Percorso professionale del Dr. Erich Bertol, specialista in ortopedia a Merano.",
    contact: `Studio del Dr. Erich Bertol, ${address.street.it}, Merano: piano terra, parcheggio presso lo studio. Appuntamenti telefonici tramite la segreteria: ${tel}.`,
    imprint: "Note legali dello studio del Dr. Erich Bertol, Merano.",
    privacy: "Informativa sulla privacy dello studio del Dr. Erich Bertol, Merano.",
  },
};

const ogImageAlt: Record<Language, string> = {
  de: "Dr. Erich Bertol, Facharzt für Orthopädie in Meran",
  it: "Dr. Erich Bertol, specialista in ortopedia a Merano",
};

export function buildMetadata(language: Language, page: PageName): Metadata {
  return {
    title: titles[language][page],
    description: descriptions[language][page],
    // Link previews (WhatsApp, e-mail, social). Image is a crop of the hero photo
    // with the patient data on the monitor pixelated.
    openGraph: {
      type: "website",
      url: routes[language][page],
      siteName: "Dr. Erich Bertol",
      locale: language === "de" ? "de_IT" : "it_IT",
      alternateLocale: language === "de" ? ["it_IT"] : ["de_IT"],
      title: titles[language][page],
      description: descriptions[language][page],
      images: [{ url: "/og-dr-bertol.jpg", width: 1200, height: 630, alt: ogImageAlt[language] }],
    },
    alternates: {
      canonical: routes[language][page],
      languages: {
        de: routes.de[page],
        it: routes.it[page],
        "x-default": routes.de[page],
      },
    },
  };
}

// Defaults for the root layout of each language (pages override title and description).
// favicon.ico stays at the root for browsers and tools that request it without a <link>.
export const siteIcons: Metadata["icons"] = {
  icon: [
    { url: "/favicon.svg", type: "image/svg+xml" },
    { url: "/favicon.ico", sizes: "48x48" },
  ],
  apple: "/apple-touch-icon.png",
};

export function rootMetadata(language: Language): Metadata {
  return {
    metadataBase: new URL(siteUrl),
    title: titles[language].home,
    description: descriptions[language].home,
    icons: siteIcons,
  };
}
