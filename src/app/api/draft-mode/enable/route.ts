import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { sanityClient } from "@/sanity/lib/client";
import { token } from "@/sanity/lib/live";

const handler = sanityClient && token
  ? defineEnableDraftMode({ client: sanityClient.withConfig({ token }) }).GET
  : null;

export async function GET(request: Request) {
  if (!handler) return new Response("Die Sanity-Vorschau benötigt eine Projekt-ID und einen Lesetoken.", { status: 503 });
  return handler(request);
}
