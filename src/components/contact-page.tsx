"use client";

import type { ContactContent, StoreContent } from "@/sanity/content/types";
import { EditorialHeading, OpeningHours, StoreAddress } from "./editorial-content";
import { motion, useReducedMotion, type Variants } from "motion/react";

const sequence: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16, delayChildren: 0.06 } },
};

const copySequence: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.08 } },
};

const reveal: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] } },
};

const mapReveal: Variants = {
  hidden: { opacity: 0, y: 34, scale: 0.99 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.86, ease: [0.22, 1, 0.36, 1] } },
};

const defaultMapSrc =
  "https://www.openstreetmap.org/export/embed.html?bbox=8.708%2C49.9965%2C8.719%2C50.0038&layer=mapnik&marker=50.0000492%2C8.7134660";

export function ContactPage({
  content, store, links, hoursLabel, mapEdit,
}: {
  content: ContactContent;
  store: StoreContent;
  links: { phone: string; email: string };
  hoursLabel: string;
  mapEdit?: string;
}) {
  const map = content.map;
  const latitude = map?.latitude ?? 50.0000492;
  const longitude = map?.longitude ?? 8.713466;
  const marker = `${latitude.toFixed(7)}%2C${longitude.toFixed(7)}`;
  const bbox = [longitude - .0055, latitude - .00365, longitude + .0055, latitude + .00365].join("%2C");
  const mapSrc = latitude === 50.0000492 && longitude === 8.713466
    ? defaultMapSrc
    : `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${marker}`;
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <motion.section
      className="contact-page content-wrap"
      aria-labelledby="contact-page-title"
      variants={sequence}
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion ? undefined : "visible"}
    >
      <motion.div className="contact-page-copy" variants={copySequence}>
        <motion.h1 id="contact-page-title" className="content-lines" variants={reveal}>
          <EditorialHeading {...content} />
        </motion.h1>
        <motion.p className="contact-page-intro" variants={reveal}>{content.intro}</motion.p>
        <motion.p className="contact-page-location-intro" variants={reveal}>{content.locationIntro}</motion.p>
        <motion.div className="contact-page-details" variants={reveal}>
          <address><StoreAddress {...store} /></address>
          <div>
            <a href={links.phone}>{store.phone}</a>
            <a href={links.email}>{store.email}</a>
          </div>
        </motion.div>
        <motion.div className="contact-page-hours" variants={reveal}>
          <strong>{hoursLabel}</strong>
          <OpeningHours rows={store.openingHours} />
        </motion.div>
      </motion.div>

      <motion.div className="contact-map-card" variants={mapReveal} data-sanity={mapEdit}>
        <iframe
          className="contact-map-frame"
          src={mapSrc}
          title="OpenStreetMap-Karte – FAHRGASSE 18, Fahrgasse 18, Dreieich-Dreieichenhain"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <div className="contact-map-wash" aria-hidden="true" />
        <div className="contact-map-overlay" aria-hidden="true">
          <svg className="contact-map-pin" viewBox="0 0 64 84" fill="none">
            <path d="M32 2C15.43 2 2 15.43 2 32c0 22.24 30 50 30 50s30-27.76 30-50C62 15.43 48.57 2 32 2Z" fill="currentColor" />
            <circle cx="32" cy="31" r="11" fill="var(--color-terracotta)" />
          </svg>
          <div className="contact-map-label">
            <strong>{map?.name ?? "FAHRGASSE 18"}</strong>
            <span>{map?.locality ?? "63303 Dreieich-Dreieichenhain"}</span>
          </div>
        </div>
        <a
          className="contact-map-route"
          href={`https://www.openstreetmap.org/directions?to=${marker}`}
          target="_blank"
          rel="noreferrer"
        >
          {map?.routeLabel ?? "Route planen"} <span aria-hidden="true">↗</span>
        </a>
      </motion.div>
    </motion.section>
  );
}
