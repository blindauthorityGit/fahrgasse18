"use client";

import type { StoreContent } from "@/sanity/content/types";
import { OpeningHours, StoreAddress } from "./editorial-content";
import { motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { useRef } from "react";
import { ParallaxMedia } from "@/components/parallax-media";

const sectionSequence: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.08, staggerChildren: 0.36 } },
};

const copySequence: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.08, staggerChildren: 0.19 } },
};

const headingSequence: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.04, staggerChildren: 0.11 } },
};

const detailSequence: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.02, staggerChildren: 0.14 } },
};

const itemReveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export function VisitSection({ store, links, hoursLabel }: { store: StoreContent; hoursLabel: string; links: { phone: string; email: string } }) {
  const { visit } = store;
  const section = useRef<HTMLElement>(null);
  const entered = useInView(section, { once: true, amount: 0.38, margin: "0px 0px -8% 0px" });
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <motion.section
      ref={section}
      className="visit-section content-wrap"
      id="kontakt"
      aria-labelledby="visit-title"
      variants={sectionSequence}
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion ? undefined : entered ? "visible" : "hidden"}
    >
      <motion.div className="visit-copy" variants={copySequence}>
        <motion.h2 id="visit-title" variants={headingSequence}>
          {visit.title?.split("\n").map((line, index) => (
            <motion.span className="visit-title-line" key={index} variants={itemReveal}>{line}</motion.span>
          ))}
          <motion.span className="visit-title-line" variants={itemReveal}>
            <span className="visit-title-accent content-lines">{visit.accent}</span>
          </motion.span>
        </motion.h2>
        <motion.p className="visit-intro" variants={itemReveal}>
          {visit.intro}
        </motion.p>
        <motion.div className="contact-details" variants={detailSequence}>
          <motion.address variants={itemReveal}><StoreAddress {...store} /></motion.address>
          <motion.div variants={itemReveal}>
            <a href={links.phone}>{store.phone}</a><br />
            <a href={links.email}>{store.email}</a>
          </motion.div>
        </motion.div>
        <motion.div className="opening-hours" variants={itemReveal}>
          <strong>{hoursLabel}</strong>
          <OpeningHours rows={store.openingHours} />
        </motion.div>
      </motion.div>
      <motion.div className="visit-photo-motion" variants={itemReveal}>
        <ParallaxMedia className="visit-photo" photo={visit.image} />
      </motion.div>
    </motion.section>
  );
}
