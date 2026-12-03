import { ContactPage } from "@/components/contact-page";
import { fieldEditor, getContent, getStore, storeLinks } from "@/sanity/lib/content";
import { getPageMetadata } from "@/sanity/lib/page-metadata";

export function generateMetadata() {
  return getPageMetadata("contact");
}

export default async function KontaktRoute() {
  const [content, store, site, editField] = await Promise.all([getContent("contact"), getStore(), getContent("site"), fieldEditor("contact")]);
  return (
    <main>
      <ContactPage content={content} store={store} links={storeLinks(store)} hoursLabel={site.hours} mapEdit={editField("map")} />
    </main>
  );
}
