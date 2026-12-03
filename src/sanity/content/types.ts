import type { PortableTextBlock } from "@portabletext/react";

export type Photo = { src?: string; alt?: string; edit?: string };
export type Heading = { title: string; accent?: string };
export type Copy = Heading & { paragraphs: string[] };

export type ProductStory = {
  _key: string;
  name: string;
  subtitle?: string;
  paragraphs: string[];
  image?: Photo;
  fit?: "contain";
  imageShape?: "landscape" | "portrait" | "square";
  highlight?: string;
};

export type Assortment = Heading & {
  intro: string;
  stories: ProductStory[];
  illustration?: Photo;
};

export type SenseCard = {
  title: string;
  subtitle: string;
  description: string;
  image: Photo;
};

export type SiteContent = {
  logo: Photo;
  shareImage?: Photo;
  assortment: string;
  seeing: string;
  riechen: string;
  schmecken: string;
  about: string;
  contact: string;
  footerContact: string;
  hours: string;
  footerLinks: string;
  impressum: string;
  datenschutz: string;
};

export type LegalContent = {
  title: string;
  intro: string;
  updated?: string;
  sections: { _key: string; _type: "legalSection"; title: string; body: PortableTextBlock[] }[];
};

export type HomeContent = {
  hero: Heading & { intro: string; mainImage: Photo; sideImage: Photo };
  senses: Heading & { intro: string; cardButton?: string; seeing: SenseCard; riechen: SenseCard; schmecken: SenseCard };
  about: Copy & { image: Photo; button?: string };
};

export type AboutContent = {
  hero: Copy & { image: Photo };
  story: Copy;
  galleryImage: Photo;
  values: Copy;
};

export type ContactContent = Heading & {
  intro: string;
  locationIntro: string;
  map?: {
    name: string;
    locality: string;
    routeLabel: string;
    latitude: number;
    longitude: number;
  };
};

export type StoreContent = {
  street: string;
  city: string;
  phone: string;
  email: string;
  openingHours: { _key: string; days: string; hours: string }[];
  visit: Heading & { intro: string; image: Photo };
};
