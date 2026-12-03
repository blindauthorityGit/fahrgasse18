import { cache } from "react";
import { createDataAttribute, stegaClean } from "next-sanity";
import { draftMode } from "next/headers";
import { defaults } from "../content/defaults";
import { documents, type DocumentId } from "../../../sanity/documents";
import { dataset, projectId } from "../../../sanity/env";
import { live, token } from "./live";
import type { Photo, StoreContent } from "../content/types";

const photo = '{alt, "src": asset->url}';

const projections = {
  home: `hero{..., mainImage${photo}, sideImage${photo}},
    senses{..., seeing{..., image${photo}}, riechen{..., image${photo}}, schmecken{..., image${photo}}}, about{..., image${photo}}`,
  seeing: `stories[]{..., image${photo}}, illustration${photo}`,
  riechen: `stories[]{..., image${photo}}, illustration${photo}`,
  schmecken: `stories[]{..., image${photo}}, illustration${photo}`,
  about: `hero{..., image${photo}}, galleryImage${photo}`,
  contact: "",
  store: `visit{..., image${photo}}`,
  site: `logo${photo}, shareImage${photo}`,
  impressum: "",
  datenschutz: "",
};

export const publishedContentEnabled = process.env.SANITY_PUBLISHED_CONTENT === "true";

export const isPreview = cache(async () => Boolean(live && token && (await draftMode()).isEnabled));

export const isSanityContentActive = cache(async () => Boolean(live && (publishedContentEnabled || await isPreview())));

type Seo = { title?: string; description?: string };

const loadContent = cache(async function <K extends DocumentId>(id: K): Promise<(typeof defaults)[K] & { seo?: Seo }> {
  if (!live || !await isSanityContentActive()) return defaults[id];

  const type = documents[id].type;
  const projection = projections[id];
  const query = `*[_id == $id && _type == $type][0]{...${projection ? `, ${projection}` : ""}}`;

  try {
    const { data } = await live.sanityFetch({ query, params: { id, type } });
    return (data as ((typeof defaults)[K] & { seo?: Seo }) | null) ?? defaults[id];
  } catch (error) {
    console.error(`Sanity-Inhalte für "${id}" konnten nicht geladen werden.`, error instanceof Error ? error.message : error);
    return defaults[id];
  }
});

export const getStore = cache(async () => loadContent("store"));

export async function getContent<K extends Exclude<DocumentId, "store">>(id: K) {
  return loadContent(id);
}

export async function fieldEditor(id: DocumentId) {
  if (!await isPreview()) return () => undefined;
  const attribute = createDataAttribute({ id, type: documents[id].type, projectId, dataset, baseUrl: "/studio" });
  return (path: string) => attribute(path);
}

export async function photoEditor(id: DocumentId) {
  const edit = await fieldEditor(id);
  return (photo: Photo | undefined, path: string) => ({ ...photo, edit: edit(path) });
}

export function storeLinks(store: StoreContent) {
  const phone = stegaClean(store.phone ?? "").replace(/[^+\d]/g, "").replace(/^00/, "+").replace(/^0/, "+49");
  const email = stegaClean(store.email ?? "");
  return { phone: `tel:${phone}`, email: `mailto:${email}` };
}
