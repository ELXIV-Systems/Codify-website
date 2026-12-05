"use client";

import { ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getScroller, getCutPx } from "../layout/pageScroller";

gsap.registerPlugin(ScrollTrigger);

type SectionTitleProps = {
  title: string;
  highlight?: string[];
  subtitle?: ReactNode;
  titleClassName?: string;
  toggleActions?: string;
  subtitleClassName?: string;
};

const START = "top 85%";
const TOGGLE_ACTIONS = "restart reset restart reset";
const WORD_DURATION = 1.4;
const WORD_STAGGER = 0.12;
const WORD_EASE = "power4.out";
const WORD_START_Y = 110;
const SUB_DURATION = 1.2;
const SUB_OFFSET = 30;
const SUB_OVERLAP = 0.6;

const styles = {
  root: "text-white",
  title: "mb-0",
  titleSize: "text-2xl md:text-4xl lg:text-6xl wide:text-[110px]",
  wordBox: "inline-block overflow-hidden pb-[0.25em] mr-[0.25em]",
  word: "word inline-block",
  wordHighlight: "text-[#FFCC00]",
  sub: "sub",
  subtitleSize:
    "text-xl pb-2 xs:pb-4 md:text-3xl md:pb-6 lg:text-4xl lg:pb-8 xl:pb-12 wide:text-5xl wide:pb-16",
};

export default function SectionTitle({
  title,
  highlight = [],
  subtitle,
  titleClassName = styles.titleSize,
  toggleActions = TOGGLE_ACTIONS,
  subtitleClassName = styles.subtitleSize,
}: SectionTitleProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const words = title.split(" ");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".word", { yPercent: WORD_START_Y });
      gsap.set(".sub", { y: SUB_OFFSET, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          scroller: getScroller(),
          start: START,
          end: () => `bottom ${getCutPx()}px`,
          toggleActions,
        },
      });

      tl.to(".word", {
        yPercent: 0,
        duration: WORD_DURATION,
        stagger: WORD_STAGGER,
        ease: WORD_EASE,
      });

      tl.to(
        ".sub",
        { y: 0, opacity: 1, duration: SUB_DURATION, ease: WORD_EASE },
        `-=${SUB_OVERLAP}`,
      );
    }, rootRef);

    return () => ctx.revert();
  }, [toggleActions]);

  return (
    <div ref={rootRef} className={styles.root}>
      <h2 className={`${titleClassName} ${styles.title}`}>
        {words.map((word, i) => (
          <span key={i} className={styles.wordBox}>
            <span
              className={`${styles.word} ${highlight.includes(word) ? styles.wordHighlight : ""}`}
            >
              {word}
            </span>
          </span>
        ))}
      </h2>
      {subtitle && (
        <p className={`${styles.sub} ${subtitleClassName}`}>{subtitle}</p>
      )}
    </div>
  );
}