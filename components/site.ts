// Single source for routes and practice data. Pages, metadata, sitemap and the
// 404 page all read from here: change a number, an address or a URL only here.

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

export const languages: Language[] = ["de", "it"];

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

// Pages outside the main navigation mark their parent entry as current.
export const navParent: Partial<Record<PageName, PageName>> = {
  manualMedicine: "services",
  infiltrations: "services",
  practice: "contact",
};

export const practice = {
  name: "Dr. Erich Bertol",
  phone: {
    display: "0473 661012",
    href: "tel:+390473661012",
    international: "+39 0473 661012",
  },
  address: {
    street: "Otto-Huber-Straße 45",
    postalCode: "39012",
    city: { de: "Meran", it: "Merano" } as Record<Language, string>,
    region: "BZ",
    country: "IT",
  },
  vatNumber: "IT02481730212",
  mapUrl: "https://www.google.com/maps/search/Otto-Huber-Stra%C3%9Fe+45,+39012+Meran",
} as const;

export const phone = practice.phone;
export const address = practice.address;

/** "39012 Meran" or "39012 Merano" */
export function cityLine(language: Language) {
  return `${address.postalCode} ${address.city[language]}`;
}

/** "Otto-Huber-Straße 45, 39012 Meran" */
export function addressLine(language: Language) {
  return `${address.street}, ${cityLine(language)}`;
}
