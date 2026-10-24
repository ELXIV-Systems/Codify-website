"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const LETTERS = ["N", "E", "T", "ı", "F", "Y"] as const;

export default function AnimatedNetify() {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const dotRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const dot = dotRef.current;

    if (!wrapper || !dot) return;

    const letters = lettersRef.current;

    const ctx = gsap.context(() => {
      const getPosition = (letterIndex: number) => {
        const letter = letters[letterIndex];

        if (!letter) return { left: 0, top: 0 };

        const wrapperRect = wrapper.getBoundingClientRect();
        const letterRect = letter.getBoundingClientRect();
        const dotRect = dot.getBoundingClientRect();

        return {
          left:
            letterRect.left -
            wrapperRect.left +
            letterRect.width / 2 -
            dotRect.width / 2,

          top:
            letterRect.top -
            wrapperRect.top +
            letterRect.height * 0.2 -
            dotRect.height,
        };
      };

      const initialPosition = getPosition(5);
      const finalPosition = getPosition(3);

      gsap.set(letters, {
        autoAlpha: 0,
        y: 14,
      });

      gsap.set(dot, {
        autoAlpha: 0,
        left: initialPosition.left,
        top: -100,
        scaleX: 1,
        scaleY: 1,
        transformOrigin: "center bottom",
      });

      const timeline = gsap.timeline({
        defaults: {
          overwrite: "auto",
        },
      });

      // 1. ظهور نرم کلمه
      timeline.to(letters, {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.035,
        ease: "power3.out",
      });

      // 2. ورود نقطه و سقوط روی Y
      timeline.to(dot, {
        autoAlpha: 1,
        duration: 0.12,
      });

      timeline.to(dot, {
        ...initialPosition,
        duration: 0.4,
        ease: "power3.in",
      });

      // فشردگی ظریف هنگام برخورد
      timeline.to(dot, {
        scaleX: 1.16,
        scaleY: 0.82,
        duration: 0.07,
        ease: "power2.out",
      });

      timeline.to(dot, {
        scaleX: 1,
        scaleY: 1,
        duration: 0.12,
        ease: "power2.out",
      });

      // 3. جهش روی E، N، F و T
      const jumps = [
        { index: 1, height: 0.8, duration: 0.42 },
        { index: 0, height: 0.65, duration: 0.38 },
        { index: 4, height: 0.55, duration: 0.35 },
        { index: 2, height: 0.35, duration: 0.3 },
      ];

      jumps.forEach(({ index, height, duration }) => {
        const target = getPosition(index);
        const jumpHeight = wrapper.getBoundingClientRect().height * height;

        const progress = { value: 0 };
        const start = { left: 0, top: 0 };

        timeline.to(progress, {
          value: 1,
          duration,
          ease: "none",

          onStart: () => {
            start.left = Number(gsap.getProperty(dot, "left"));
            start.top = Number(gsap.getProperty(dot, "top"));
            progress.value = 0;
          },

          onUpdate: () => {
            const t = progress.value;

            const left = start.left + (target.left - start.left) * t;

            const top =
              start.top +
              (target.top - start.top) * t -
              4 * jumpHeight * t * (1 - t);

            gsap.set(dot, { left, top });
          },

          onComplete: () => {
            gsap.set(dot, {
              left: target.left,
              top: target.top,
            });
          },
        });

        timeline.to(dot, {
          scaleX: 1.12,
          scaleY: 0.86,
          duration: 0.06,
          ease: "power1.out",
        });

        timeline.to(dot, {
          scaleX: 1,
          scaleY: 1,
          duration: 0.1,
          ease: "power1.out",
        });
      });

      // 4. بازگشت نقطه به جایگاه اصلی i
      timeline.to(dot, {
        left: finalPosition.left,
        top: finalPosition.top - wrapper.getBoundingClientRect().height * 0.3,
        duration: 0.2,
        ease: "power2.out",
      });

      timeline.to(dot, {
        top: finalPosition.top,
        duration: 0.22,
        ease: "power2.in",
      });

      // 5. پایان انیمیشن و سکون
      timeline.to(dot, {
        scaleX: 1,
        scaleY: 1,
        duration: 0.1,
        ease: "power2.out",
      });
    }, wrapper);

    return () => ctx.revert();
  }, []);

  return (
    <span
      ref={wrapperRef}
      aria-label="NETiFY"
      className="
        inline-flex
        whitespace-nowrap font-heading font-bold text-white text-[clamp(4rem,14vw,16rem)] leading-none tracking-tight
        relative
      "
    >
      {LETTERS.map((letter, index) => (
        <span
          key={`${letter}-${index}`}
          ref={(element) => {
            lettersRef.current[index] = element;
          }}
          aria-hidden="true"
          className="
            inline-block
          "
        >
          {letter}{" "}
        </span>
      ))}

      <span
        ref={dotRef}
        aria-hidden="true"
        className="
          h-[0.12em] w-[0.12em]
          bg-yellow-400
          rounded-full
          pointer-events-none opacity-0
          absolute left-0 top-0
        "
      />
    </span>
  );
}
