"use client";

import { useLayoutEffect, useRef } from "react";

import gsap from "gsap";

import MagneticButton from "@/components/ui/MagneticButton";
import { CONTACT } from "./contact.config";

type SuccessMessageProps = {
  onReset: () => void;
};

const CIRCLE_DURATION = 0.7;
const CHECK_DURATION = 0.4;
const CHECK_OVERLAP = 0.1;
const TEXT_DURATION = 0.6;
const TEXT_OFFSET = 20;
const TEXT_STAGGER = 0.12;
const TEXT_OVERLAP = 0.2;
const EASE = "power3.out";
const FADE_SELECTOR = ".fade";

const styles = {
  root: "flex flex-col items-center gap-4 py-8 text-center",
  icon: "h-16 w-16",
  title: "fade text-2xl text-white",
  text: "fade text-white/70",
  buttonBox: "fade mt-2",
  button: "rounded-xl border border-white/20 px-6 py-3 text-white",
};

export default function SuccessMessage({ onReset }: SuccessMessageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<SVGCircleElement>(null);
  const checkRef = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const circle = circleRef.current;
    const check = checkRef.current;
    if (!circle || !check) return;

    const ctx = gsap.context(() => {
      const circleLength = circle.getTotalLength();
      const checkLength = check.getTotalLength();

      gsap.set(circle, {
        strokeDasharray: circleLength,
        strokeDashoffset: circleLength,
      });
      gsap.set(check, {
        strokeDasharray: checkLength,
        strokeDashoffset: checkLength,
      });
      gsap.set(FADE_SELECTOR, { y: TEXT_OFFSET, opacity: 0 });

      const tl = gsap.timeline({ defaults: { ease: EASE } });

      tl.to(circle, { strokeDashoffset: 0, duration: CIRCLE_DURATION })
        .to(
          check,
          { strokeDashoffset: 0, duration: CHECK_DURATION },
          `-=${CHECK_OVERLAP}`
        )
        .to(
          FADE_SELECTOR,
          { y: 0, opacity: 1, duration: TEXT_DURATION, stagger: TEXT_STAGGER },
          `-=${TEXT_OVERLAP}`
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className={styles.root}>
      <svg
        viewBox="0 0 52 52"
        className={styles.icon}
        fill="none"
        stroke="#FFCC00"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle ref={circleRef} cx="26" cy="26" r="24" />
        <path ref={checkRef} d="M14 27l8 8 16-16" />
      </svg>

      <h3 className={styles.title}>{CONTACT.success.title}</h3>
      <p className={styles.text}>{CONTACT.success.text}</p>

      <div className={styles.buttonBox}>
        <MagneticButton
          type="button"
          onClick={onReset}
          className={styles.button}
        >
          {CONTACT.success.again}
        </MagneticButton>
      </div>
    </div>
  );
}