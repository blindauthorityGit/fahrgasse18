import { defineArrayMember, defineField, defineType, getPublishedId } from "sanity";
import { documents, type DocumentId } from "./documents";

const documentPreview = {
  select: { id: "_id", title: "title" },
  prepare({ id, title }: { id?: string; title?: string }) {
    const documentId = id && getPublishedId(id);
    const pageTitle = documentId && Object.hasOwn(documents, documentId)
      ? documents[documentId as DocumentId].title
      : undefined;
    return { title: pageTitle || title || "Website-Inhalt" };
  },
};

const text = (name: string, title: string) =>
  defineField({ name, title, type: "text", rows: 3 });

const label = (name: string, title: string) => defineField({ name, title, type: "string" });

const heading = () => [
  defineField({
    name: "title",
    title: "Überschrift",
    type: "text",
    rows: 2,
    description: "Zeilenumbrüche werden auf der Website übernommen.",
    validation: (rule) => rule.required(),
  }),
  defineField({ name: "accent", title: "Hervorgehobener Teil der Überschrift", type: "text", rows: 2 }),
];

const paragraphs = () =>
  defineField({
    name: "paragraphs",
    title: "Absätze",
    type: "array",
    of: [defineArrayMember({ type: "text", title: "Absatz", rows: 4 })],
  });

const photo = (name: string, title: string) => defineField({ name, title, type: "contentPhoto" });

const seo = (group?: string) => defineField({
  name: "seo", title: "Suchergebnis und Teilen", type: "object", group,
  fields: [label("title", "Seitentitel"), text("description", "Beschreibung")],
});

const sense = (name: string, title: string) => defineField({ name, title, type: "senseCard" });

export const schemaTypes = [
  defineType({
    name: "contentPhoto",
    title: "Bild",
    type: "image",
    fields: [defineField({ name: "alt", title: "Alternativtext", type: "string", description: "Für rein dekorative Bilder leer lassen." })],
  }),
  defineType({
    name: "senseCard",
    title: "Sortimentskarte",
    type: "object",
    fields: [
      defineField({ name: "title", title: "Titel", type: "string", validation: (rule) => rule.required() }),
      defineField({ name: "subtitle", title: "Unterzeile", type: "string" }),
      text("description", "Beschreibung"),
      photo("image", "Bild"),
    ],
  }),
  defineType({
    name: "homePage",
    title: "Startseite",
    type: "document",
    preview: documentPreview,
    groups: [{ name: "hero", title: "Einstieg", default: true }, { name: "senses", title: "Sortimentskarten" }, { name: "about", title: "Über uns" }, { name: "seo", title: "SEO" }],
    fields: [
      seo("seo"),
      defineField({
        name: "hero", title: "Einstieg", type: "object", group: "hero",
        fields: [...heading(), text("intro", "Einleitung"), photo("mainImage", "Großes Foto"), photo("sideImage", "Kleines Foto")],
      }),
      defineField({
        name: "senses", title: "Sortiment", type: "object", group: "senses",
        fields: [...heading(), text("intro", "Einleitung"), sense("seeing", "Sehen & Fühlen"), sense("riechen", "Riechen"), sense("schmecken", "Schmecken"), label("cardButton", "Button der Sortimentskarten")],
      }),
      defineField({
        name: "about", title: "Über-uns-Teaser", type: "object", group: "about",
        fields: [...heading(), paragraphs(), photo("image", "Foto"), label("button", "Button zu Über uns")],
      }),
    ],
  }),
  defineType({
    name: "assortmentPage",
    title: "Sortimentsseite",
    type: "document",
    preview: documentPreview,
    groups: [
      { name: "products", title: "Produkte", default: true },
      { name: "hero", title: "Seitenkopf" },
      { name: "seo", title: "SEO" },
    ],
    fields: [
      seo("seo"),
      ...heading().map((field) => ({ ...field, group: "hero" })),
      { ...text("intro", "Einleitung"), group: "hero" },
      { ...photo("illustration", "Illustration im Seitenkopf"), group: "hero" },
      defineField({
        name: "stories",
        group: "products",
        title: "Produkte",
        description: "Mit „Produkt hinzufügen“ ergänzt du das Sortiment. Ziehe die Einträge am Griff in die gewünschte Reihenfolge.",
        type: "array",
        of: [defineArrayMember({
          name: "productStory",
          title: "Produkt",
          type: "object",
          fields: [
            defineField({ name: "name", title: "Produkt oder Marke", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "subtitle", title: "Unterzeile", type: "string" }),
            paragraphs(),
            photo("image", "Bild"),
            defineField({ name: "highlight", title: "Hervorgehobener Schlusssatz", type: "string" }),
            defineField({
              name: "fit", title: "Bilddarstellung", type: "string",
              options: { list: [{ title: "Ganzes Bild zeigen", value: "contain" }] },
              description: "Leer lassen für einen flächenfüllenden Bildausschnitt.",
            }),
            defineField({
              name: "imageShape", title: "Bildformat", type: "string",
              options: { list: [{ title: "Querformat", value: "landscape" }, { title: "Hochformat", value: "portrait" }, { title: "Quadratisch", value: "square" }] },
              hidden: ({ document }) => document?._id?.replace(/^drafts\./, "") !== "schmecken",
            }),
          ],
          preview: { select: { title: "name", subtitle: "subtitle", media: "image" } },
        })],
      }),
    ],
  }),
  defineType({
    name: "aboutPage",
    title: "Über uns",
    type: "document",
    preview: documentPreview,
    groups: [{ name: "hero", title: "Einstieg", default: true }, { name: "story", title: "Geschichte" }, { name: "values", title: "Haltung" }, { name: "seo", title: "SEO" }],
    fields: [
      seo("seo"),
      defineField({
        name: "hero", title: "Einstieg", type: "object", group: "hero",
        fields: [...heading(), paragraphs(), photo("image", "Foto")],
      }),
      defineField({
        name: "story", title: "Geschichte des Ladens", type: "object", group: "story",
        fields: [...heading(), paragraphs()],
      }),
      defineField({ name: "galleryImage", title: "Großes Foto zwischen Geschichte und Haltung", type: "contentPhoto", group: "story" }),
      defineField({
        name: "values", title: "Haltung", type: "object", group: "values",
        fields: [...heading(), paragraphs()],
      }),
    ],
  }),
  defineType({
    name: "contactPage",
    title: "Kontakt",
    type: "document",
    preview: documentPreview,
    fields: [
      seo(),
      ...heading(), text("intro", "Einleitung"), text("locationIntro", "Hinweis zum Standort"),
      defineField({
        name: "map", title: "Karte und Anfahrt", type: "object",
        fields: [
          label("name", "Name auf der Karte"), label("locality", "Ort auf der Karte"), label("routeLabel", "Button zur Routenplanung"),
          defineField({ name: "latitude", title: "Breitengrad", type: "number", validation: (rule) => rule.required().min(-85).max(85) }),
          defineField({ name: "longitude", title: "Längengrad", type: "number", validation: (rule) => rule.required().min(-180).max(180) }),
        ],
      }),
    ],
  }),
  defineType({
    name: "storeDetails",
    title: "Ladendaten",
    type: "document",
    preview: documentPreview,
    groups: [{ name: "details", title: "Adresse & Öffnungszeiten", default: true }, { name: "visit", title: "Besuchsteaser" }],
    fields: [
      defineField({ name: "street", title: "Straße und Hausnummer", type: "string", group: "details", validation: (rule) => rule.required() }),
      defineField({ name: "city", title: "Postleitzahl und Ort", type: "string", group: "details", validation: (rule) => rule.required() }),
      defineField({ name: "phone", title: "Telefon", type: "string", group: "details", validation: (rule) => rule.required() }),
      defineField({ name: "email", title: "E-Mail", type: "string", group: "details", validation: (rule) => rule.required().email() }),
      defineField({
        name: "openingHours", title: "Öffnungszeiten", type: "array", group: "details",
        of: [defineArrayMember({
          name: "openingHoursRow",
          title: "Öffnungszeit",
          type: "object",
          fields: [
            defineField({ name: "days", title: "Tage", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "hours", title: "Uhrzeit oder Hinweis", type: "string", validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: "days", subtitle: "hours" } },
        })],
      }),
      defineField({
        name: "visit", title: "Besuchsteaser", type: "object", group: "visit",
        fields: [...heading(), text("intro", "Einleitung"), photo("image", "Ladenfoto")],
      }),
    ],
  }),
  defineType({
    name: "siteChrome",
    title: "Navigation und Footer",
    type: "document",
    preview: documentPreview,
    fields: [
      photo("logo", "Logo"), photo("shareImage", "Bild beim Teilen"), label("assortment", "Menü Sortiment"),
      label("seeing", "Menü Sehen & Fühlen"), label("riechen", "Menü Riechen"),
      label("schmecken", "Menü Schmecken"), label("about", "Menü Über uns"), label("contact", "Menü Kontakt"),
      label("footerContact", "Footer-Überschrift Kontakt"), label("hours", "Überschrift Öffnungszeiten"),
      label("footerLinks", "Footer-Überschrift Links"), label("impressum", "Link zum Impressum"),
      label("datenschutz", "Link zum Datenschutz"),
    ],
  }),
  defineType({
    name: "legalPage",
    title: "Rechtstext",
    type: "document",
    preview: documentPreview,
    fields: [
      seo(),
      label("title", "Überschrift"), text("intro", "Einleitung"), label("updated", "Stand"),
      defineField({
        name: "sections", title: "Abschnitte", type: "array",
        of: [defineArrayMember({
          name: "legalSection", title: "Abschnitt", type: "object",
          fields: [
            label("title", "Überschrift"),
            defineField({
              name: "body", title: "Text", type: "array",
              of: [defineArrayMember({
                type: "block",
                styles: [{ title: "Absatz", value: "normal" }, { title: "Adresse", value: "address" }, { title: "Öffnungszeiten", value: "hours" }],
                lists: [],
                marks: {
                  decorators: [{ title: "Fett", value: "strong" }, { title: "Kursiv", value: "em" }, { title: "Code", value: "code" }],
                  annotations: [defineField({
                    name: "link", title: "Link", type: "object",
                    fields: [
                      defineField({ name: "href", title: "Adresse", type: "url", validation: (rule) => rule.required().uri({ scheme: ["https", "http", "mailto", "tel"], allowRelative: true }) }),
                      defineField({ name: "newTab", title: "In neuem Tab öffnen", type: "boolean" }),
                    ],
                  })],
                },
              })],
            }),
          ],
        })],
      }),
    ],
  }),
];
