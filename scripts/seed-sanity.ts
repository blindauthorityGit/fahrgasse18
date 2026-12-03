import { access, readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { getCliClient } from "sanity/cli";
import { documents, type DocumentId } from "../sanity/documents";
import { apiVersion, sanityConfigured } from "../sanity/env";
import { defaults } from "../src/sanity/content/defaults";
import { pageSeo } from "../src/sanity/content/metadata";

const ids = Object.keys(documents) as DocumentId[];

function contentFields(id: DocumentId): Record<string, unknown> {
  const seo = id in pageSeo ? pageSeo[id as keyof typeof pageSeo] : undefined;
  switch (id) {
    case "home": {
      const { senses } = defaults.home;
      return {
        ...defaults.home,
        seo,
        senses: {
          ...senses,
          seeing: { ...senses.seeing, _type: "senseCard" },
          riechen: { ...senses.riechen, _type: "senseCard" },
          schmecken: { ...senses.schmecken, _type: "senseCard" },
        },
      };
    }
    case "store":
      return { ...defaults.store, openingHours: defaults.store.openingHours.map((row) => ({ ...row, _type: "openingHoursRow" })) };
    case "seeing":
    case "riechen":
    case "schmecken":
      return { ...defaults[id], seo, stories: defaults[id].stories.map((row) => ({ ...row, _type: "productStory" })) };
    default:
      return { ...defaults[id], seo };
  }
}

function isPhoto(value: object): value is { src: string; alt?: string } {
  return "src" in value && typeof value.src === "string" && value.src.startsWith("/images/");
}

function photosIn(value: unknown): string[] {
  if (!value || typeof value !== "object") return [];
  return isPhoto(value) ? [value.src] : Object.values(value).flatMap(photosIn);
}

function imagePath(src: string) {
  return join(process.cwd(), "public", "images", basename(src));
}

async function seed() {
  const sources = [...new Set(ids.flatMap((id) => photosIn(contentFields(id))))];
  await Promise.all(sources.map((src) => access(imagePath(src))));
  const productCount = defaults.seeing.stories.length + defaults.riechen.stories.length + defaults.schmecken.stories.length;

  if (process.argv.includes("--dry-run")) {
    console.log(`${ids.length} Dokumente, ${productCount} Produkte und ${sources.length} vorhandene Bilder geprüft.`);
    return;
  }

  if (!sanityConfigured) throw new Error("NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local setzen.");
  const client = getCliClient({ apiVersion }).withConfig({ useCdn: false, perspective: "raw" });
  if (!client.config().token) throw new Error("Mit 'npx sanity login' anmelden und den Import erneut starten.");

  const existing = await client.fetch<(Record<string, unknown> & { _id: string; _type: string })[]>(
    "*[_id in $ids]{_id, _type, seo, illustration, map, shareImage, senses{cardButton}, about{button}}",
    { ids: [...ids, ...ids.map((id) => `drafts.${id}`)] },
  );

  const uploaded = new Map<string, string>();

  async function resolveValue(value: unknown): Promise<unknown> {
    if (!value || typeof value !== "object") return value;
    if (isPhoto(value)) {
      let ref = uploaded.get(value.src);
      if (!ref) {
        const asset = await client.assets.upload("image", await readFile(imagePath(value.src)), { filename: basename(value.src) });
        ref = asset._id;
        uploaded.set(value.src, ref);
      }
      return { _type: "contentPhoto", asset: { _type: "reference", _ref: ref }, alt: value.alt };
    }
    if (Array.isArray(value)) {
      const items = [];
      for (const item of value) items.push(await resolveValue(item));
      return items;
    }
    const fields: Record<string, unknown> = {};
    for (const [key, field] of Object.entries(value)) {
      if (field !== undefined) fields[key] = await resolveValue(field);
    }
    return fields;
  }

  for (const id of ids) {
    const { type, title } = documents[id];
    const records = existing.filter((record) => record._id === id || record._id === `drafts.${id}`);
    if (records.some((record) => record._type !== type)) throw new Error(`Dokument-ID "${id}" hat einen anderen Typ.`);
    if (!records.length) {
      const fields = await resolveValue(contentFields(id)) as Record<string, unknown>;
      await client.createIfNotExists({ _id: id, _type: type, ...fields });
      console.log(`${title} übernommen.`);
      continue;
    }

    // Add fields introduced after the first import without changing any existing copy or product order.
    const allFields = contentFields(id);
    for (const record of records) {
      const additions: Record<string, unknown> = {};
      for (const key of ["seo", "illustration", "map", "shareImage"] as const) {
        if (allFields[key] && record[key] == null) additions[key] = await resolveValue(allFields[key]);
      }
      if (id === "home") {
        const senses = record.senses as { cardButton?: string } | null;
        const about = record.about as { button?: string } | null;
        if (senses && senses.cardButton == null) additions["senses.cardButton"] = defaults.home.senses.cardButton;
        if (about && about.button == null) additions["about.button"] = defaults.home.about.button;
      }
      if (Object.keys(additions).length) await client.patch(record._id).setIfMissing(additions).commit();
    }
    console.log(`${title}: vorhandene Inhalte beibehalten.`);
  }
}

seed().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
