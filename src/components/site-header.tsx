"use client";

import type { SiteContent } from "@/sanity/content/types";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function SiteHeader({ site }: { site: SiteContent }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="FAHRGASSE 18 – Startseite" onClick={closeMobileMenu} data-sanity={site.logo?.edit}>
        {site.logo?.src && <Image src={site.logo.src} alt={site.logo.alt ?? ""} width={158} height={88} priority />}
      </Link>
      <button
        className={`menu-toggle${mobileMenuOpen ? " is-open" : ""}`}
        type="button"
        aria-label={mobileMenuOpen ? "Menü schließen" : "Menü öffnen"}
        aria-expanded={mobileMenuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMobileMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav id="primary-navigation" className={`main-nav${mobileMenuOpen ? " is-open" : ""}`} aria-label="Hauptnavigation">
        <details className="nav-dropdown">
          <summary aria-haspopup="true">{site.assortment} <span aria-hidden="true" /></summary>
          <div className="nav-dropdown-menu">
            <Link href="/sortiment/sehen-fuehlen" onClick={closeMobileMenu}>{site.seeing}</Link>
            <Link href="/sortiment/riechen" onClick={closeMobileMenu}>{site.riechen}</Link>
            <Link href="/sortiment/schmecken" onClick={closeMobileMenu}>{site.schmecken}</Link>
          </div>
        </details>
        <Link href="/ueber-uns" onClick={closeMobileMenu}>{site.about}</Link>
        <Link className="nav-contact" href="/kontakt" onClick={closeMobileMenu}>{site.contact}</Link>
      </nav>
    </header>
  );
}
