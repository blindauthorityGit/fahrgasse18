import { stegaClean } from "next-sanity";
import { pageMetadata } from "@/lib/seo";
import { documents } from "../../../sanity/documents";
import { pageSeo } from "../content/metadata";
import { getContent } from "./content";

export async function getPageMetadata(id: keyof typeof pageSeo) {
  const [{ seo }, site] = await Promise.all([getContent(id), getContent("site")]);
  const fallback = pageSeo[id];
  return pageMetadata(
    stegaClean(seo?.title) || fallback.title,
    stegaClean(seo?.description) || fallback.description,
    documents[id].path,
    stegaClean(site.shareImage),
  );
}
