"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";
import type { Assortment, ProductStory } from "@/sanity/content/types";

const revealSequence: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.04 } },
};

const reveal: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const drawRule: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] } },
};

const textSequence: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.06 } },
};

const heroSequence: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.08 } },
};

type Category = "seeing" | "riechen" | "schmecken";

export function AssortmentPage({ category, content, productsEdit }: { category: Category; content: Assortment; productsEdit?: string }) {
  const reduceMotion = useReducedMotion() ?? false;
  const stories = content.stories ?? [];
  const titleId = `${category}-title`;
  const rows = (items: ProductStory[], start: number) => items.map((story, offset) => {
    const index = start + offset;
    const productId = `${category}-product-${index}`;
    const rowClass = category === "seeing" ? "" : ` ${category}-product-row`;
    const layoutClass = index % 2 ? "is-reversed" : category !== "seeing" || index < stories.length - 1 ? "has-divider" : "";
    const imageShape = category === "schmecken" && story.imageShape ? ` schmecken-image-${story.imageShape}` : "";
    const imageFit = story.fit === "contain" ? " is-contained" : "";

    return (
      <motion.section
        key={story._key}
        className={`seeing-product-row${rowClass} ${layoutClass}`}
        aria-labelledby={productId}
        variants={revealSequence}
        initial={reduceMotion ? false : "hidden"}
        whileInView={reduceMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.22, margin: "0px 0px -5% 0px" }}
      >
        <div className="seeing-product-inner">
          <motion.div
            className={`seeing-product-image${imageShape}${imageFit}`}
            variants={reveal}
            data-sanity={story.image?.edit}
          >
            {story.image?.src && <Image src={story.image.src} alt={story.image.alt ?? ""} fill sizes="(max-width: 760px) 100vw, 50vw" />}
          </motion.div>
          <motion.div className="seeing-product-copy" variants={textSequence}>
            <motion.h2 id={productId} variants={reveal}>{story.name}</motion.h2>
            <motion.div className="seeing-title-rule" variants={drawRule} aria-hidden="true" />
            {story.subtitle && (
              <motion.p className={story._key === "seeing-9" ? "seeing-subtitle is-label" : "seeing-subtitle"} variants={reveal}>
                {story.subtitle}
              </motion.p>
            )}
            {story.paragraphs?.map((paragraph, paragraphIndex) => (
              <motion.p className="seeing-body" key={paragraphIndex} variants={reveal}>{paragraph}</motion.p>
            ))}
            {story.highlight && <motion.p className="seeing-subtitle" variants={reveal}>{story.highlight}</motion.p>}
          </motion.div>
        </div>
      </motion.section>
    );
  });

  return (
    <div className="seeing-page">
      <motion.section
        className="seeing-hero content-wrap"
        aria-labelledby={titleId}
        variants={heroSequence}
        initial={reduceMotion ? false : "hidden"}
        animate={reduceMotion ? undefined : "visible"}
      >
        <motion.div className="seeing-hero-art" variants={reveal} data-sanity={content.illustration?.edit}>
          {content.illustration?.src && <Image src={content.illustration.src} alt={content.illustration.alt ?? ""} fill priority sizes="(max-width: 760px) 42vw, 480px" />}
        </motion.div>
        <motion.div className="seeing-hero-copy" variants={reveal}>
          <h1 id={titleId} className="content-lines">{content.title}{content.accent && <> <span>{content.accent}</span></>}</h1>
          <p>{content.intro}</p>
        </motion.div>
      </motion.section>

      {category === "riechen" ? (
        <div className="seeing-products seeing-band-sand riechen-products" data-sanity={productsEdit}>{rows(stories, 0)}</div>
      ) : (
        <div className="seeing-products" data-sanity={productsEdit}>
          {Array.from({ length: Math.ceil(stories.length / 2) }, (_, index) => (
            <div className={`seeing-band seeing-band-${index % 2 ? "cream" : "sand"}`} key={index}>
              {rows(stories.slice(index * 2, index * 2 + 2), index * 2)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
