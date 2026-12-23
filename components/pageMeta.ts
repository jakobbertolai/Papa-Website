import type { Metadata } from "next";

// Server-side metadata helper for the per-page <title>, description and
// hreflang alternates. The routes map is duplicated from SitePage.tsx on
// purpose: SitePage is a client component ("use client"), and metadata is
// evaluated on the server at build time, so this module stays server-safe.
// Keep the two route maps in sync when URLs change.

export type Language = "de" | "it";
export type PageName =
  | "home"
  | "services"
  | "manualMedicine"
  | "infiltrations"
  | "practice"
  | "about"
  | "contact"
  | "imprint"
  | "privacy";

export const siteUrl = "https://www.drbertol.com";

export const routes: Record<Language, Record<PageName, string>> = {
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

const titles: Record<Language, Record<PageName, string>> = {
  de: {
    home: "Facharzt für Orthopädie Meran – Dr. Erich Bertol",
    services: "Leistungen – Dr. Erich Bertol, Orthopädie Meran",
    manualMedicine: "Manuelle Medizin – Dr. Erich Bertol, Orthopädie Meran",
    infiltrations: "Infiltrationen – Dr. Erich Bertol, Orthopädie Meran",
    practice: "Praxis – Dr. Erich Bertol, Meran",
    about: "Dr. Erich Bertol – Facharzt für Orthopädie",
    contact: "Kontakt – Praxis Dr. Erich Bertol, Meran",
    imprint: "Impressum – Dr. Erich Bertol",
    privacy: "Datenschutz – Dr. Erich Bertol",
  },
  it: {
    home: "Ortopedico Merano – Dr. Erich Bertol, specialista in ortopedia",
    services: "Prestazioni – Dr. Erich Bertol, ortopedia Merano",
    manualMedicine: "Medicina manuale – Dr. Erich Bertol, ortopedia Merano",
    infiltrations: "Infiltrazioni – Dr. Erich Bertol, ortopedia Merano",
    practice: "Studio – Dr. Erich Bertol, Merano",
    about: "Dr. Erich Bertol – Specialista in ortopedia",
    contact: "Contatti – Studio Dr. Erich Bertol, Merano",
    imprint: "Note legali – Dr. Erich Bertol",
    privacy: "Privacy – Dr. Erich Bertol",
  },
};

const descriptions: Record<Language, Record<PageName, string>> = {
  de: {
    home: "Facharzt für Orthopädie in Meran (Burggrafenamt): Praxis von Dr. Erich Bertol für konservative Orthopädie. Termine telefonisch über das Sekretariat: 0473 661012.",
    services: "Behandlungsschwerpunkte der Praxis Dr. Erich Bertol in Meran. Termine über das Sekretariat: 0473 661012.",
    manualMedicine: "Manuelle Medizin in der Praxis Dr. Erich Bertol in Meran: Der Tastbefund führt zu einer Diagnose. Termine über das Sekretariat: 0473 661012.",
    infiltrations: "Infiltrationen in der Praxis Dr. Erich Bertol in Meran: gezieltes Einbringen von Medikamenten am Bewegungsapparat. Termine über das Sekretariat: 0473 661012.",
    practice: "Praxis Dr. Erich Bertol in Meran, Otto-Huber-Straße 45. Termine telefonisch über das Sekretariat: 0473 661012.",
    about: "Werdegang von Dr. Erich Bertol, Facharzt für Orthopädie in Meran.",
    contact: "Kontakt zur Praxis Dr. Erich Bertol in Meran. Termine telefonisch über das Sekretariat: 0473 661012.",
    imprint: "Impressum der Praxis Dr. Erich Bertol, Meran.",
    privacy: "Datenschutzhinweise der Praxis Dr. Erich Bertol, Meran.",
  },
  it: {
    home: "Ortopedico a Merano (Burgraviato): studio del Dr. Erich Bertol, specialista in ortopedia conservativa. Appuntamenti telefonici tramite la segreteria: 0473 661012.",
    services: "Ambiti di trattamento dello studio del Dr. Erich Bertol a Merano. Appuntamenti tramite la segreteria: 0473 661012.",
    manualMedicine: "Medicina manuale nello studio del Dr. Erich Bertol a Merano: il reperto palpatorio porta a una diagnosi. Appuntamenti tramite la segreteria: 0473 661012.",
    infiltrations: "Infiltrazioni nello studio del Dr. Erich Bertol a Merano: somministrazione mirata di farmaci a livello dell’apparato locomotore. Appuntamenti tramite la segreteria: 0473 661012.",
    practice: "Studio del Dr. Erich Bertol a Merano, Otto-Huber-Straße 45. Appuntamenti telefonici tramite la segreteria: 0473 661012.",
    about: "Percorso professionale del Dr. Erich Bertol, specialista in ortopedia a Merano.",
    contact: "Contatti dello studio del Dr. Erich Bertol a Merano. Appuntamenti telefonici tramite la segreteria: 0473 661012.",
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
