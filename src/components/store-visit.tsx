import { defaults } from "@/sanity/content/defaults";
import { getContent, getStore, photoEditor, storeLinks } from "@/sanity/lib/content";
import { VisitSection } from "./visit-section";

export async function StoreVisit() {
  const [store, editPhoto, site] = await Promise.all([getStore(), photoEditor("store"), getContent("site")]);
  const visit = store.visit ?? defaults.store.visit;
  return (
    <VisitSection
      store={{ ...store, visit: { ...visit, image: editPhoto(visit.image, "visit.image") ?? {} } }}
      links={storeLinks(store)}
      hoursLabel={site.hours}
    />
  );
}
