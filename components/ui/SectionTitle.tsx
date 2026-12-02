"use client";

import { ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getScroller, getCutPx } from "../layout/pageScroller";

gsap.registerPlugin(ScrollTrigger);

const START = "top 85%";
const TOGGLE_ACTIONS = "restart reset restart reset";
const DEFAULT_TITLE_SIZE = "text-2xl md:text-4xl lg:text-6xl wide:text-[110px]";
const DEFAULT_SUBTITLE_SIZE =
  "text-xl md:text-3xl lg:text-4xl wide:text-5xl pb-2 xs:pb-4 md:pb-6 lg:pb-8 xl:pb-12 wide:pb-16";
const WORD_DURATION = 1.4;
const WORD_STAGGER = 0.12;
const WORD_EASE = "power4.out";
const WORD_START_Y = 110;
const SUB_DURATION = 1.2;
const SUB_OFFSET = 30;
const SUB_OVERLAP = 0.6;

type SectionTitleProps = {
  title: string;
  highlight?: string[];
  subtitle?: ReactNode;
  titleClassName?: string;
  toggleActions?: string;
  subtitleClassName?: string;
};

export default function SectionTitle({
  title,
  highlight = [],
  subtitle,
  titleClassName = DEFAULT_TITLE_SIZE,
  toggleActions = TOGGLE_ACTIONS,
  subtitleClassName = DEFAULT_SUBTITLE_SIZE,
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
    <div ref={rootRef} className="text-white">
      <h2 className={`${titleClassName} mb-0`}>
        {words.map((word, i) => (
          <span
            key={i}
            className="inline-block overflow-hidden pb-[0.25em] mr-[0.25em]"
          >
            <span
              className={`word inline-block ${
                highlight.includes(word) ? "text-[#FFCC00]" : ""
              }`}
            >
              {word}
            </span>
          </span>
        ))}
      </h2>
      {subtitle && <p className={`sub ${subtitleClassName}`}>{subtitle}</p>}
    </div>
  );
}

/*
<SectionTitle
  title="xyz"
  highlight={["y", "z"]}
  subtitle="متن کوچک زیر عنوان"
  titleClassName="text-4xl md:text-6xl"
  toggleActions="restart reset restart reset"(رفتار انیمیشن هنگام ورود و خروج از ویوپورت)
/>
*/
