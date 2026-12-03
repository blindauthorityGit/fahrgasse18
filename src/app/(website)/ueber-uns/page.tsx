import { AboutPage } from "@/components/about-page";
import { StoreVisit } from "@/components/store-visit";
import { defaults } from "@/sanity/content/defaults";
import { getContent, photoEditor } from "@/sanity/lib/content";
import { getPageMetadata } from "@/sanity/lib/page-metadata";

export function generateMetadata() {
  return getPageMetadata("about");
}

export default async function AboutRoute() {
  const [content, editPhoto] = await Promise.all([getContent("about"), photoEditor("about")]);
  const hero = content.hero ?? defaults.about.hero;
  return (
    <main>
      <AboutPage content={{
        hero: { ...hero, image: editPhoto(hero.image, "hero.image") ?? {} },
        story: content.story ?? defaults.about.story,
        galleryImage: editPhoto(content.galleryImage, "galleryImage") ?? {},
        values: content.values ?? defaults.about.values,
      }} />
      <StoreVisit />
    </main>
  );
}
