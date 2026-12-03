import { legal } from "./legal";
import { riechenStories, schmeckenStories, seeingStories } from "./stories";
import type { AboutContent, Assortment, ContactContent, HomeContent, SiteContent, StoreContent } from "./types";

const assortmentIntro = "Wir freuen uns, dass wir einen Auszug aus der Produktpalette anbieten können.";

const seeing: Assortment = { title: "Sehen &", accent: "Fühlen", intro: assortmentIntro, stories: seeingStories, illustration: { src: "/images/sortiment-sehen-illustration.png", alt: "" } };
const riechen: Assortment = { title: "Riechen", intro: assortmentIntro, stories: riechenStories, illustration: { src: "/images/sortiment-riechen-illustration.png", alt: "" } };
const schmecken: Assortment = { title: "Schmecken", intro: assortmentIntro, stories: schmeckenStories, illustration: { src: "/images/sortiment-schmecken-illustration.png", alt: "" } };

const home: HomeContent = {
  hero: {
    title: "Geschenke\nfür alle",
    accent: "Sinne.",
    intro: "Von außergewöhnlichen Taschen und kleinen Lieblingsstücken über duftende Seifen bis zu feinen Genussideen: In der FAHRGASSE 18 gibt es Dinge, die Freude machen – beim Entdecken und beim Verschenken.",
    mainImage: { src: "/images/hero-storefront.jpg", alt: "Blumen vor dem Fachwerkhaus der FAHRGASSE 18" },
    sideImage: { src: "/images/hero-bag.jpg", alt: "Tasche aus recycelten Materialien" },
  },
  senses: {
    title: "Drei Sinneswelten.",
    accent: "Unendlich viele Ideen.",
    cardButton: "Jetzt entdecken",
    intro: "Unterschiedliche Dinge, eine gemeinsame Idee: Freude am Entdecken. Ein kleiner Einblick in das, was dich bei uns erwartet.",
    seeing: {
      title: "Sehen & Fühlen",
      subtitle: "Dinge die man gerne in der Hand hat",
      description: "Taschen mit Charakter, besondere Accessoires und kleine Alltagsbegleiter, die auffallen und Freude machen.",
      image: { src: "/images/sense-sehen.jpg", alt: "Frau mit Tasche auf einem Feldweg" },
    },
    riechen: {
      title: "Riechen",
      subtitle: "Kleine Auszeiten zum Verschenken.",
      description: "Duftende Seifen und ausgewählte Pflegeideen für ein bisschen Verwöhnzeit zwischendurch.",
      image: { src: "/images/sense-riechen.jpg", alt: "Ausgewählte Seifen und Pflegeprodukte im Laden" },
    },
    schmecken: {
      title: "Schmecken",
      subtitle: "Genuss, der Freude macht.",
      description: "Schokolade, Kaffee, Tee, Gewürze und feine Spezialitäten für alle, die gute Kleinigkeiten zu schätzen wissen.",
      image: { src: "/images/sense-schmecken.jpg", alt: "Handgemachte Schokolade und Kakaopulver" },
    },
  },
  about: {
    title: "Nicht alltäglich.",
    accent: "Genau deshalb\nbesonders.",
    button: "Mehr über uns",
    paragraphs: [
      "Im August 2021 hat Anja Spiegel die FAHRGASSE 18 im Herzen von Dreieichenhain eröffnet. Ihre Idee: ein kleiner Laden für brauchbare, außergewöhnliche Geschenke und für Menschen, die gern etwas Besonderes entdecken.",
      "Hier geht es nicht um endlose Produktlisten. Es geht um Dinge mit Charakter, um persönliche Begegnungen und darum, Geschenke vor Ort zu sehen, zu fühlen und auszusuchen.",
    ],
    image: { src: "/images/about-street.jpg", alt: "Blick durch die historische Fahrgasse in Dreieichenhain" },
  },
};

const about: AboutContent = {
  hero: {
    title: "Ein Laden\nvoller Ideen.",
    accent: "Und Freude\nam Entdecken.",
    paragraphs: ["Manchmal sind es gerade die nicht alltäglichen Dinge, die besonders viel Freude machen. Genau für solche Entdeckungen gibt es die FAHRGASSE 18."],
    image: { src: "/images/ueber-uns-hero.jpg", alt: "Blumen im Vordergrund, dahinter der Laden in der Fahrgasse" },
  },
  story: {
    title: "Die Idee hinter",
    accent: "FAHRGASSE 18",
    paragraphs: [
      "Im August 2021 hat Anja Spiegel in Dreieichenhain einen kleinen Laden eröffnet. Ihre Vorstellung: ein Ort für brauchbare und außergewöhnliche Geschenke – für nette Menschen und ausdrücklich auch für einen selbst.",
      "Seitdem steht bei uns das Entdecken im Mittelpunkt. Taschen, kleine Alltagsbegleiter, duftende Seifen und feine Köstlichkeiten: Das Sortiment verbindet ganz unterschiedliche Dinge, die uns neugierig machen und die wir gern weiterempfehlen.",
    ],
  },
  galleryImage: { src: "/images/ueber-uns-aussen.jpg", alt: "Außenansicht der FAHRGASSE 18 mit dem Ladenschild" },
  values: {
    title: "Nicht einfach mehr.",
    accent: "Sondern etwas Besonderes.",
    paragraphs: [
      "Wir suchen nach Dingen, die uns selbst gefallen und hinter denen eine interessante Idee steckt. Manchmal ist es das Design, manchmal ein ungewöhnliches Material, eine besondere Herstellung oder einfach die Freude, die ein Produkt auslöst.",
      "Dabei interessieren uns auch die Menschen und Geschichten hinter den Marken. Statt riesiger Auswahl möchten wir Dinge zeigen, die man gern verschenkt – und über die man gern spricht.",
    ],
  },
};

const contact: ContactContent = {
  title: "Wir freuen\nuns auf",
  accent: "deinen\nBesuch!",
  intro: "Ob du eine bestimmte Geschenkidee suchst oder einfach mal stöbern möchtest: Komm gern in der FAHRGASSE 18 vorbei.",
  locationIntro: "Du findest uns mitten in Dreieichenhain.",
  map: {
    name: "FAHRGASSE 18",
    locality: "63303 Dreieich-Dreieichenhain",
    routeLabel: "Route planen",
    latitude: 50.0000492,
    longitude: 8.713466,
  },
};

const store: StoreContent = {
  street: "Fahrgasse 18",
  city: "63303 Dreieich",
  phone: "06103 – 988 37 40",
  email: "info@fahrgasse18.de",
  openingHours: [
    { _key: "donnerstag-freitag", days: "Donnerstag–Freitag", hours: "10–13 / 15–18 Uhr" },
    { _key: "samstag", days: "Samstag", hours: "10–16 Uhr" },
  ],
  visit: {
    title: "Komm rein.\nSchau dich um.",
    accent: "Finde etwas\nSchönes.",
    intro: "Du findest uns in der Fahrgasse 18, mitten in Dreieichenhain. Komm vorbei, lass dich inspirieren und entdecke die kleinen und großen Besonderheiten unseres Ladens.",
    image: { src: "/images/contact-shop.jpg", alt: "Eingang und Schaufenster der FAHRGASSE 18" },
  },
};

const site: SiteContent = {
  logo: { src: "/images/logo.svg", alt: "FAHRGASSE 18 – Geschenke für alle Sinne" },
  shareImage: { src: "/images/open-graph.png", alt: "FAHRGASSE 18 – Geschenke für alle Sinne" },
  assortment: "Sortiment",
  seeing: "Sehen & Fühlen",
  riechen: "Riechen",
  schmecken: "Schmecken",
  about: "Über uns",
  contact: "Kontakt",
  footerContact: "Kontakt:",
  hours: "Öffnungszeiten:",
  footerLinks: "Links:",
  impressum: "Impressum",
  datenschutz: "Datenschutz",
};

export const defaults = { home, seeing, riechen, schmecken, about, contact, store, site, ...legal };
