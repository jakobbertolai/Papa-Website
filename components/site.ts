// Single source for routes and practice data. Pages, metadata, sitemap and the
// 404 page all read from here: change a number, an address or a URL only here.

export type Language = "de" | "it";
export type PageName = "home" | "services" | "about" | "contact" | "imprint" | "privacy";

export const languages: Language[] = ["de", "it"];

export const siteUrl = "https://www.drbertol.com";

export const routes: Record<Language, Record<PageName, string>> = {
  de: {
    home: "/",
    services: "/leistungen/",
    about: "/dr-bertol/",
    contact: "/kontakt/",
    imprint: "/impressum/",
    privacy: "/datenschutz/",
  },
  it: {
    home: "/it/",
    services: "/it/prestazioni/",
    about: "/it/dr-bertol/",
    contact: "/it/contatto/",
    imprint: "/it/note-legali/",
    privacy: "/it/privacy/",
  },
};

// Sections that used to be pages of their own (Etappe 4). The old URLs redirect
// here with 308 (vercel.json "redirects"): change both places together.
export const anchors = {
  de: { manualMedicine: "manuelle-medizin", infiltrations: "infiltrationen", access: "anfahrt" },
  it: { manualMedicine: "medicina-manuale", infiltrations: "infiltrazioni", access: "come-arrivare" },
} as const;

/** "/leistungen/#manuelle-medizin" and the like. */
export function anchorHref(language: Language, page: PageName, anchor: keyof (typeof anchors)["de"]) {
  return `${routes[language][page]}#${anchors[language][anchor]}`;
}

export const practice = {
  name: "Dr. Erich Bertol",
  phone: {
    display: "0473 661012",
    href: "tel:+390473661012",
    international: "+39 0473 661012",
  },
  address: {
    // Official bilingual street name; Italian pages use "Via Otto Huber 45" (confirmed 24.12.2026).
    street: { de: "Otto-Huber-Straße 45", it: "Via Otto Huber 45" } as Record<Language, string>,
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

/** "Otto-Huber-Straße 45, 39012 Meran" or "Via Otto Huber 45, 39012 Merano" */
export function addressLine(language: Language) {
  return `${address.street[language]}, ${cityLine(language)}`;
}

/** How to find and reach the practice (all confirmed by Dr. Bertol, 24.12.2026). */
export function accessFacts(language: Language): string[] {
  return language === "de"
    ? [
        "Erdgeschoss, barrierefreier Zugang",
        "Vordereingang mit Klingel und Praxisschild",
        "Parken direkt an der Praxis",
        "Bushaltestelle Rennweg: 10 Minuten zu Fuß",
        "Bahnhof Meran: 20 Minuten zu Fuß",
      ]
    : [
        "Piano terra, accesso senza barriere",
        "Ingresso principale con campanello e targa dello studio",
        "Parcheggio direttamente presso lo studio",
        "Fermata dell’autobus Via delle Corse (Rennweg): 10 minuti a piedi",
        "Stazione di Merano: 20 minuti a piedi",
      ];
}
