"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { AssortmentHeroCopy } from "./assortment-hero-copy";

const stories = [
  {
    name: "HOPERY",
    image: "/images/sortiment-hopery.jpg",
    alt: "Seifendose und Pflegeprodukte von HOPERY",
    paragraphs: [
      "HOPERY ist ein Social Business, das auf eine 30-jährige Familientradition in der Naturkosmetik zurückblickt. Für die Pflegeprodukte verwendet HOPERY ausschließlich natürliche Rohstoffe. Die Produkte sind palmölfrei und werden ohne Tierversuche hergestellt.",
      "Bei uns findest du auch die passende Seifendose aus nachwachsendem Bambus und Mais.",
      "Pro gekauftem HOPERY-Produkt gehen automatisch 20 Cent als Spende an Orangutan Outreach.",
    ],
  },
  {
    name: "Kleine Auszeit",
    image: "/images/sortiment-kleine-auszeit.jpg",
    alt: "Handgemachte Dusch- und Haarseifen von Kleine Auszeit",
    paragraphs: [
      "Nicole Hensel stellt die Dusch- und Haarseifen von Kleine Auszeit in ihrer Manufaktur her. Die Produkte werden komplett plastikfrei hergestellt und verpackt. Sie sind vegan und enthalten weder Palmöl noch Silikone oder Sulfate.",
      "Sehr beliebt ist auch die Deocreme auf Natronbasis.",
      "Wenn du echte Handarbeit schätzt und wissen möchtest, was in deinen Pflegeprodukten steckt, wirst du hier fündig.",
    ],
  },
  {
    name: "puremetics",
    image: "/images/sortiment-riechen-illustration.png",
    alt: "Illustration von Seife, Pflegeöl und Kräutern",
    fit: "contain",
    paragraphs: [
      "Die Mission von puremetics ist es, hochwertige, plastikfreie und vegane Kosmetikprodukte zu schaffen. Bei uns besonders beliebt sind die 3in1 Dusch-Fluffs und die kosmetischen Öle.",
    ],
  },
];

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

export function RiechenPage() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <div className="seeing-page">
      <motion.section
        className="seeing-hero content-wrap"
        aria-labelledby="riechen-title"
        variants={heroSequence}
        initial={reduceMotion ? false : "hidden"}
        animate={reduceMotion ? undefined : "visible"}
      >
        <motion.div className="seeing-hero-art" variants={reveal}>
          <Image
            src="/images/sortiment-riechen-illustration.png"
            alt=""
            fill
            priority
            sizes="(max-width: 760px) 42vw, 480px"
          />
        </motion.div>
        <AssortmentHeroCopy titleId="riechen-title" variants={reveal}>Riechen</AssortmentHeroCopy>
      </motion.section>

      <div className="seeing-products seeing-band-sand riechen-products">
        {stories.map((story, index) => (
          <motion.section
            key={story.name}
            className={`seeing-product-row ${index % 2 ? "is-reversed" : "has-divider"} riechen-product-row`}
            aria-labelledby={`riechen-product-${index}`}
            variants={revealSequence}
            initial={reduceMotion ? false : "hidden"}
            whileInView={reduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.22, margin: "0px 0px -5% 0px" }}
          >
            <div className="seeing-product-inner">
              <motion.div className={`seeing-product-image ${story.fit === "contain" ? "is-contained" : ""}`} variants={reveal}>
                <Image src={story.image} alt={story.alt} fill sizes="(max-width: 760px) 100vw, 50vw" />
              </motion.div>
              <motion.div className="seeing-product-copy" variants={textSequence}>
                <motion.h2 id={`riechen-product-${index}`} variants={reveal}>{story.name}</motion.h2>
                <motion.div className="seeing-title-rule" variants={drawRule} aria-hidden="true" />
                {story.paragraphs.map((paragraph, paragraphIndex) => (
                  <motion.p className="seeing-body" key={`${story.name}-${paragraphIndex}`} variants={reveal}>{paragraph}</motion.p>
                ))}
              </motion.div>
            </div>
          </motion.section>
        ))}
      </div>
    </div>
  );
}
