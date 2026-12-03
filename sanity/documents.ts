export const documents = {
  home: { type: "homePage", title: "Startseite", path: "/" },
  seeing: { type: "assortmentPage", title: "Sehen & Fühlen", path: "/sortiment/sehen-fuehlen" },
  riechen: { type: "assortmentPage", title: "Riechen", path: "/sortiment/riechen" },
  schmecken: { type: "assortmentPage", title: "Schmecken", path: "/sortiment/schmecken" },
  about: { type: "aboutPage", title: "Über uns", path: "/ueber-uns" },
  contact: { type: "contactPage", title: "Kontakt", path: "/kontakt" },
  impressum: { type: "legalPage", title: "Impressum", path: "/impressum" },
  datenschutz: { type: "legalPage", title: "Datenschutz", path: "/datenschutz" },
  site: { type: "siteChrome", title: "Navigation & Footer", path: "/" },
  store: { type: "storeDetails", title: "Ladendaten", path: "/kontakt" },
} as const;

export type DocumentId = keyof typeof documents;
