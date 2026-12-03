"use client";

import type { AboutContent } from "@/sanity/content/types";
import { EditorialHeading } from "./editorial-content";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";

const sequence: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16, delayChildren: 0.06 } },
};

const copySequence: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const reveal: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] } },
};

const photoReveal: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.99 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.82, ease: [0.22, 1, 0.36, 1] } },
};

export function AboutPage({ content }: { content: AboutContent }) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <div className="about-page">
      <motion.section
        className="about-page-hero content-wrap"
        aria-labelledby="about-page-title"
        variants={sequence}
        initial={reduceMotion ? false : "hidden"}
        animate={reduceMotion ? undefined : "visible"}
      >
        <motion.div className="about-page-hero-copy" variants={copySequence}>
          <motion.h1 id="about-page-title" className="content-lines" variants={reveal}><EditorialHeading {...content.hero} /></motion.h1>
          {content.hero.paragraphs?.map((paragraph, index) => (
            <motion.p variants={reveal} key={index}>{paragraph}</motion.p>
          ))}
        </motion.div>
        <motion.div className="about-page-hero-photo" variants={photoReveal} data-sanity={content.hero.image?.edit}>
          {content.hero.image?.src && <Image
            src={content.hero.image.src}
            alt={content.hero.image.alt ?? ""}
            fill
            priority
            sizes="(max-width: 760px) 100vw, 42vw"
          />}
        </motion.div>
      </motion.section>

      <motion.section
        className="about-page-story content-wrap"
        aria-labelledby="about-story-title"
        variants={sequence}
        initial={reduceMotion ? false : "hidden"}
        whileInView={reduceMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.28, margin: "0px 0px -4% 0px" }}
      >
        <motion.div className="about-page-story-copy" variants={copySequence}>
          <motion.h2 id="about-story-title" className="content-lines" variants={reveal}><EditorialHeading {...content.story} /></motion.h2>
          {content.story.paragraphs?.map((paragraph, index) => (
            <motion.p variants={reveal} key={index}>{paragraph}</motion.p>
          ))}
        </motion.div>
      </motion.section>

      <motion.div
        className="about-page-gallery content-wrap"
        aria-label="Einblicke in und rund um die FAHRGASSE 18"
        variants={sequence}
        initial={reduceMotion ? false : "hidden"}
        whileInView={reduceMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.2, margin: "0px 0px -4% 0px" }}
      >
        <motion.div className="about-page-gallery-photo" variants={photoReveal} data-sanity={content.galleryImage?.edit}>
          {content.galleryImage?.src && <Image
            src={content.galleryImage.src}
            alt={content.galleryImage.alt ?? ""}
            fill
            sizes="(max-width: 1296px) 100vw, 1232px"
          />}
        </motion.div>
      </motion.div>

      <motion.section
        className="about-page-values content-wrap"
        aria-labelledby="about-values-title"
        variants={sequence}
        initial={reduceMotion ? false : "hidden"}
        whileInView={reduceMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.3, margin: "0px 0px -5% 0px" }}
      >
        <motion.div className="about-page-values-copy" variants={copySequence}>
          <motion.h2 id="about-values-title" className="content-lines" variants={reveal}><EditorialHeading {...content.values} /></motion.h2>
          {content.values.paragraphs?.map((paragraph, index) => (
            <motion.p variants={reveal} key={index}>{paragraph}</motion.p>
          ))}
        </motion.div>
      </motion.section>
    </div>
  );
}
