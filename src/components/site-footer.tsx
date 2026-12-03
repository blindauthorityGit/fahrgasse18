import Image from "next/image";
import Link from "next/link";
import type { SiteContent, StoreContent } from "@/sanity/content/types";
import { storeLinks } from "@/sanity/lib/content";
import { OpeningHours, StoreAddress } from "./editorial-content";

export function SiteFooter({ store, site }: { store: StoreContent; site: SiteContent }) {
  const links = storeLinks(store);

  return (
    <footer className="site-footer">
      <Link className="footer-brand" href="/" aria-label="FAHRGASSE 18 – Startseite" data-sanity={site.logo?.edit}>
        {site.logo?.src && <Image src={site.logo.src} alt="" width={112} height={62} />}
      </Link>
      <div className="footer-grid content-wrap">
        <div>
          <h2>{site.footerContact}</h2>
          <p><StoreAddress {...store} /></p>
          <a href={links.phone}>{store.phone}</a>
          <a href={links.email}>{store.email}</a>
        </div>
        <div>
          <h2>{site.hours}</h2>
          <OpeningHours rows={store.openingHours} />
        </div>
        <div>
          <h2>{site.footerLinks}</h2>
          <Link href="/impressum">{site.impressum}</Link>
          <Link href="/datenschutz">{site.datenschutz}</Link>
        </div>
      </div>
    </footer>
  );
}
