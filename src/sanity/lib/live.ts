import { defineLive } from "next-sanity/live";
import { sanityClient } from "./client";

export const token = process.env.SANITY_API_READ_TOKEN;

export const live = sanityClient
  ? defineLive({ client: sanityClient, serverToken: token, browserToken: token })
  : null;
