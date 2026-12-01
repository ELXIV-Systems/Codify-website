"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getScroller } from "../layout/pageScroller";

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHT_COLOR = "#FFCC30";
const HIGHLIGHT_WORDS = ["supportive", "motivating", "future", "growth"];

const CHUNKS = [
  "quality, market-driven education in a supportive and motivating",
  "environment. We aim to prepare confident, skilled students for the",
  "future while nurturing continuous growth and an unwavering belief in",
  "their potential.",
];

// حالت اولیه هر کلمه
const GHOST_OPACITY = 0.12;
const GHOST_BLUR = 12;
const START_SCALE = 0.7;

// ظاهر شدن سایه هنگام ورود به صفحه
const GHOST_START = "top 90%";
const GHOST_END = "top 40%";

// قفل شدن صفحه و طول اسکرول
const PIN_START = "top top";
const PIN_LENGTH = "+=300%";
const SCRUB = 1;

// زمان‌بندی انیمیشن
const WORD_DURATION = 1;
const WORD_STAGGER = 0.25;
const CHUNK_GAP = 0.2;
const WORD_EASE = "power2.out";

const isHighlight = (word: string) =>
  HIGHLIGHT_WORDS.includes(word.toLowerCase().replace(/[.,;:!?]/g, ""));

export default function TechSkill() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    if (!section || !text) return;
    const scroller = getScroller();

    const ctx = gsap.context(() => {
      const chunks = text.querySelectorAll<HTMLElement>("[data-chunk]");
      const allWords = text.querySelectorAll<HTMLElement>("[data-word]");

      gsap.set(allWords, {
        opacity: GHOST_OPACITY,
        scale: START_SCALE,
        filter: `blur(${GHOST_BLUR}px)`,
        transformOrigin: "50% 50%",
      });

      gsap.fromTo(
        text,
        { opacity: 0 },
        {
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            scroller,
            start: GHOST_START,
            end: GHOST_END,
            scrub: true,
          },
        },
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          scroller,
          start: PIN_START,
          end: PIN_LENGTH,
          pin: true,
          scrub: SCRUB,
        },
      });

      chunks.forEach((chunk, i) => {
        const words = chunk.querySelectorAll<HTMLElement>("[data-word]");
        tl.to(
          words,
          {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: WORD_DURATION,
            stagger: WORD_STAGGER,
            ease: WORD_EASE,
          },
          i === 0 ? 0 : `>${CHUNK_GAP}`,
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className={
        "h-svh text-center text-white/90 flex items-center justify-center " +
        "flex-col"
      }
    >
      <p className="text-[18px] xs:text-[22px] md:text-[42px] xl:text-[54px] wide:text-[84px] w-[95%] xs:w-[85%]">
        We provide practical, high-
      </p>
      <p
        ref={textRef}
        className="text-[22px] md:text-[42px] xl:text-[54px] wide:text-[84px] w-[85%] leading-[1.4] text-left"
      >
        {CHUNKS.map((chunk, i) => (
          <span key={i} data-chunk>
            {chunk.split(" ").map((word, j) => (
              <span key={j}>
                <span
                  data-word
                  className="inline-block will-change-[transform,opacity,filter]"
                  style={
                    isHighlight(word) ? { color: HIGHLIGHT_COLOR } : undefined
                  }
                >
                  {word}
                </span>{" "}
              </span>
            ))}
          </span>
        ))}
      </p>
    </div>
  );
}
