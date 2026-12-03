"use client";

import type { HomeContent, Photo } from "@/sanity/content/types";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type Variants } from "motion/react";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const titleSequence: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.12, staggerChildren: 0.11 } },
};

const titleLine: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] } },
};

function HeroCopy({ reduceMotion, content }: { reduceMotion: boolean; content: HomeContent["hero"] }) {
  return (
    <div className="hero-copy">
      <motion.h1
        id="hero-title"
        variants={titleSequence}
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
      >
        {content.title?.split("\n").map((line, index) => (
          <motion.span className="hero-title-line" key={index} variants={titleLine}>{line}</motion.span>
        ))}
        <motion.span className="hero-title-line hero-title-accent content-lines" variants={titleLine}>{content.accent}</motion.span>
      </motion.h1>
      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {content.intro}
      </motion.p>
    </div>
  );
}

function EntranceImage({
  photo,
  delay,
  reduceMotion,
  sizes,
}: {
  photo?: Photo;
  delay: number;
  reduceMotion: boolean;
  sizes: string;
}) {
  return (
    <motion.div
      className="hero-gallery-entry"
      data-sanity={photo?.edit}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.78, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {photo?.src && <Image src={photo.src} alt={photo.alt ?? ""} fill priority sizes={sizes} />}
    </motion.div>
  );
}

export function HeroScene({ content }: { content: HomeContent["hero"] }) {
  const hero = useRef<HTMLElement>(null);
  const mainFrame = useRef<HTMLDivElement>(null);
  const sideFrame = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  const copyX = useTransform(smoothScrollProgress, [0, 1], ["0%", "-34%"]);
  const copyY = useTransform(smoothScrollProgress, [0, 1], ["0%", "-3%"]);
  const copyOpacity = useTransform(smoothScrollProgress, [0, 0.88], [1, 0]);

  useGSAP(
    () => {
      if (reduceMotion || !hero.current) return;

      const scrollRange = {
        trigger: hero.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.9,
        invalidateOnRefresh: true,
      };

      [
        { target: mainFrame.current, yPercent: -21 },
        { target: sideFrame.current, yPercent: -6 },
      ].forEach(({ target, yPercent }) => {
        if (!target) return;
        gsap.to(target, { yPercent, ease: "none", scrollTrigger: { ...scrollRange } });
      });
    },
    { scope: hero, dependencies: [reduceMotion], revertOnUpdate: true },
  );

  return (
    <section ref={hero} className="hero content-wrap" aria-labelledby="hero-title">
      <motion.div
        className="hero-copy-scroll"
        style={reduceMotion ? undefined : { x: copyX, y: copyY, opacity: copyOpacity }}
      >
        <HeroCopy reduceMotion={reduceMotion} content={content} />
      </motion.div>
      <div className="hero-gallery" aria-label="Einblicke in den Laden und das Sortiment">
        <div ref={mainFrame} className="hero-gallery-main">
          <EntranceImage
            photo={content.mainImage}
            delay={0.2}
            reduceMotion={reduceMotion}
            sizes="(max-width: 700px) 62vw, 32vw"
          />
        </div>
        <div ref={sideFrame} className="hero-gallery-side">
          {/* The portrait crop scales the landscape source to the frame's height. */}
          <EntranceImage
            photo={content.sideImage}
            delay={0.34}
            reduceMotion={reduceMotion}
            sizes="(max-width: 700px) 680px, 810px"
          />
        </div>
      </div>
    </section>
  );
}
