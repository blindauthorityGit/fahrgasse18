import { Analytics } from "@vercel/analytics/next";
import { stegaClean } from "next-sanity";
import { VisualEditing } from "next-sanity/visual-editing";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteUrl } from "@/lib/seo";
import { defaults } from "@/sanity/content/defaults";
import { getContent, getStore, isPreview, isSanityContentActive, photoEditor, storeLinks } from "@/sanity/lib/content";
import { live } from "@/sanity/lib/live";

function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default async function WebsiteLayout({ children }: { children: React.ReactNode }) {
  const [content, siteContent, editPhoto, preview, useSanity] = await Promise.all([
    getStore(),
    getContent("site"),
    photoEditor("site"),
    isPreview(),
    isSanityContentActive(),
  ]);
  const site = { ...siteContent, logo: editPhoto(siteContent.logo, "logo") };

  const store = stegaClean(content);
  const links = storeLinks(store);
  const telephone = links.phone.slice("tel:".length);
  const email = links.email.slice("mailto:".length);
  const [, postalCode, city] = store.city?.match(/^(\d{5})\s+(.+)$/) ?? [];
  const hasDefaultHours = store.openingHours?.length === defaults.store.openingHours.length
    && store.openingHours.every(({ days, hours }, index) => {
      const row = defaults.store.openingHours[index];
      return row.days === days && row.hours === hours;
    });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@type": "Store",
            "@id": `${siteUrl}/#store`,
            name: "FAHRGASSE 18",
            alternateName: "FAHRGASSE 18 – Geschenke und Besonderes",
            url: siteUrl,
            logo: new URL(stegaClean(site.logo.src) || "/images/logo.svg", siteUrl).href,
            image: new URL(store.visit?.image?.src || "/images/contact-shop.jpg", siteUrl).href,
            description: "Ein Geschenkeladen mit Taschen, Accessoires, Seifen, Pflegeprodukten, Kaffee, Tee und Schokolade in Dreieichenhain.",
            telephone,
            email,
            founder: { "@type": "Person", name: "Anja Spiegel" },
            address: {
              "@type": "PostalAddress",
              streetAddress: store.street,
              addressLocality: city || store.city,
              addressRegion: "Hessen",
              postalCode,
              addressCountry: "DE",
            },
            geo: { "@type": "GeoCoordinates", latitude: 50.0000492, longitude: 8.713466 },
            hasMap: "https://www.openstreetmap.org/?mlat=50.0000492&mlon=8.713466#map=18/50.0000492/8.713466",
            openingHoursSpecification: hasDefaultHours ? [
              { "@type": "OpeningHoursSpecification", dayOfWeek: ["Thursday", "Friday"], opens: "10:00", closes: "13:00" },
              { "@type": "OpeningHoursSpecification", dayOfWeek: ["Thursday", "Friday"], opens: "15:00", closes: "18:00" },
              { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "16:00" },
            ] : undefined,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${siteUrl}/#website`,
            url: siteUrl,
            name: "FAHRGASSE 18",
            inLanguage: "de-DE",
            publisher: { "@id": `${siteUrl}/#store` },
          }),
        }}
      />
      <SiteHeader site={site} />
      {children}
      <SiteFooter store={content} site={site} />
      {useSanity && live && <live.SanityLive />}
      {preview && <VisualEditing />}
      {!preview && <Analytics />}
    </>
  );
}
