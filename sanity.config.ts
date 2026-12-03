"use client";

import { defineConfig, getPublishedId } from "sanity";
import { defineDocuments, defineLocations, presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { documents, type DocumentId } from "./sanity/documents";
import { dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";

const pages = Object.entries(documents).filter(([id]) => id !== "store" && id !== "site");

const pageLocations = defineLocations({
  select: { id: "_id" },
  resolve: (doc) => {
    const id = doc?.id;
    const page = typeof id === "string" ? documents[getPublishedId(id) as DocumentId] : undefined;
    return { locations: page ? [{ title: page.title, href: page.path }] : [] };
  },
});

export default defineConfig({
  name: "fahrgasse18",
  title: "FAHRGASSE 18",
  projectId: projectId || "unconfigured",
  dataset,
  basePath: "/studio",
  plugins: [
    structureTool({
      title: "Inhalte",
      structure: (S) => {
        const item = (id: DocumentId) => {
          const { type, title } = documents[id];
          return S.listItem().id(id).title(title)
            .child(S.document().schemaType(type).documentId(id).title(title));
        };
        return S.list().title("Website").items([
          item("home"),
          S.listItem().id("sortiment").title("Sortiment").child(
            S.list().title("Sortiment").items([item("seeing"), item("riechen"), item("schmecken")]),
          ),
          item("about"),
          item("contact"),
          S.divider(),
          item("store"),
          item("site"),
          item("impressum"),
          item("datenschutz"),
        ]);
      },
    }),
    presentationTool({
      title: "Live-Vorschau",
      previewUrl: {
        initial: "/",
        previewMode: {
          enable: "/api/draft-mode/enable",
          disable: "/api/draft-mode/disable",
        },
      },
      resolve: {
        mainDocuments: defineDocuments(pages.map(([id, page]) => ({
          route: page.path,
          filter: "_id == $id",
          params: { id },
        }))),
        locations: {
          homePage: pageLocations,
          assortmentPage: pageLocations,
          aboutPage: pageLocations,
          contactPage: pageLocations,
          legalPage: pageLocations,
          siteChrome: defineLocations({ locations: [{ title: "Startseite", href: "/" }] }),
          storeDetails: defineLocations({
            locations: [
              { title: "Kontakt", href: "/kontakt" },
              { title: "Besuchsteaser auf der Startseite", href: "/" },
            ],
          }),
        },
      },
    }),
  ],
  schema: { types: schemaTypes },
  document: {
    newDocumentOptions: () => [],
    actions: (actions) => actions.filter(({ action }) => action !== "duplicate" && action !== "delete" && action !== "unpublish"),
  },
});
