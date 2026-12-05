
"use client";

import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getScroller } from "../layout/pageScroller";

gsap.registerPlugin(ScrollTrigger);

const CENTER_TEXT = true;
const BREAK_WORD = "and";
const BREAK_WORD_TWO = "for";
const WHITE_LIT = "rgba(255, 255, 255, 0.95)";
const GOLD_LIT = "#FFC300";

type Segment = {
  text: string;
  highlight?: boolean;
};

type Props = {
  id: string;
  segments: Segment[];
  endTrigger?: string;
  start?: string;
  end?: string;
  className?: string;
};

export default function ScrollRevealHeading({
  id,
  segments,
  endTrigger,
  start = "top bottom",
  end = "top top",
  className = "",
}: Props) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  const fullText = segments.map((s) => s.text).join("");

  const match = new RegExp(`\\b${BREAK_WORD}\\b`, "i").exec(fullText);
  const matchTwo = new RegExp(`\\b${BREAK_WORD_TWO}\\b`, "i").exec(fullText);
  const breakIndex = match ? match.index + match[0].length : -1;
  const breakIndexTwo = matchTwo ? matchTwo.index + matchTwo[0].length : -1;

  let offset = 0;

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    const letters = heading.querySelectorAll<HTMLSpanElement>("[data-letter]");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      letters.forEach((el) => {
        el.style.color = el.dataset.lit ?? WHITE_LIT;
      });
      return;
    }

    const endEl = endTrigger ? document.querySelector(endTrigger) : heading;
    if (!endEl) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heading,
          scroller: getScroller(),
          endTrigger: endEl,
          start,
          end,
          scrub: true,
        },
      });

      letters.forEach((el, i) => {
        tl.set(el, { color: el.dataset.lit }, i + 1);
      });

      tl.to({}, { duration: 1 });
    }, heading);

    return () => ctx.revert();
  }, [endTrigger, start, end]);

  return (
    <h2
      ref={headingRef}
      id={id}
      aria-label={fullText}
      className={`
        text-white/20
        wide:mt-32
        md:mt-16 md:leading-[1.3]
        ${CENTER_TEXT ? "text-center" : ""}
        ${className}
      `}
    >
      {segments.map((seg, s) =>
        Array.from(seg.text).map((ch, i) => {
          const globalIndex = offset++;
          return (
            <Fragment key={`${s}-${i}`}>
              {globalIndex === breakIndex && <br aria-hidden="true" />}
              {globalIndex === breakIndexTwo && <br aria-hidden="true" />}
              <span
                data-letter
                data-lit={seg.highlight ? GOLD_LIT : WHITE_LIT}
                aria-hidden="true"
                className={`
                  ${seg.highlight ? "text-[#FFC300]/40" : ""}
                `}
              >
                {ch}
              </span>
            </Fragment>
          );
        }),
      )}
    </h2>
  );
}
