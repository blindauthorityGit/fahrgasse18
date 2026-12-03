import { AboutTeaser } from "@/components/about-teaser";
import { HeroScene } from "@/components/hero-scene";
import { SenseSection } from "@/components/sense-section";
import { StoreVisit } from "@/components/store-visit";
import { getPageMetadata } from "@/sanity/lib/page-metadata";
import { defaults } from "@/sanity/content/defaults";
import { getContent, photoEditor } from "@/sanity/lib/content";

export function generateMetadata() {
  return getPageMetadata("home");
}

export default async function Home() {
  const [content, editPhoto] = await Promise.all([getContent("home"), photoEditor("home")]);
  const hero = content.hero ?? defaults.home.hero;
  const senses = content.senses ?? defaults.home.senses;
  const about = content.about ?? defaults.home.about;
  const cards = { ...senses };

  for (const key of ["seeing", "riechen", "schmecken"] as const) {
    const card = senses[key];
    if (card) cards[key] = { ...card, image: editPhoto(card.image, `senses.${key}.image`) ?? {} };
  }

  return (
    <main>
      <HeroScene content={{
        ...hero,
        mainImage: editPhoto(hero.mainImage, "hero.mainImage") ?? {},
        sideImage: editPhoto(hero.sideImage, "hero.sideImage") ?? {},
      }} />
      <SenseSection content={cards} />
      <AboutTeaser content={{ ...about, image: editPhoto(about.image, "about.image") ?? {} }} />
      <StoreVisit />
    </main>
  );
}
