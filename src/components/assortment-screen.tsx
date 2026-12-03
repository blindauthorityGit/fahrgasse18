import { fieldEditor, getContent, photoEditor } from "@/sanity/lib/content";
import { AssortmentPage } from "./assortment-page";
import { StoreVisit } from "./store-visit";

export async function AssortmentScreen({ category }: { category: "seeing" | "riechen" | "schmecken" }) {
  const [content, editPhoto, editField] = await Promise.all([getContent(category), photoEditor(category), fieldEditor(category)]);
  const stories = content.stories?.map((story) => ({
    ...story,
    image: editPhoto(story.image, `stories[_key=="${story._key}"].image`),
  })) ?? [];

  return (
    <main>
      <AssortmentPage category={category} productsEdit={editField("stories")} content={{ ...content, stories, illustration: editPhoto(content.illustration, "illustration") }} />
      <StoreVisit />
    </main>
  );
}
