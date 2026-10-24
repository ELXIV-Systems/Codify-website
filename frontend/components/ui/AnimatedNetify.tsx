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
      // Calculate the dot position relative to the wrapper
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

      // Define the initial and final dot positions
      const initialPosition = getPosition(5); // Y
      const finalPosition = getPosition(3); // Dotless i

      // Set the initial state of the letters
      gsap.set(letters, {
        autoAlpha: 0,
        y: 14,
      });

      // Set the initial state of the dot
      gsap.set(dot, {
        autoAlpha: 0,
        left: initialPosition.left,
        top: -100,
        scaleX: 1,
        scaleY: 1,
        transformOrigin: "center bottom",
      });

      // Create the main animation timeline
      const timeline = gsap.timeline({
        defaults: {
          overwrite: "auto",
        },
      });

      // 1. Reveal the letters
      timeline.to(letters, {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.035,
        ease: "power3.out",
      });

      // 2. Reveal the dot
      timeline.to(dot, {
        autoAlpha: 1,
        duration: 0.12,
      });

      // 3. Drop the dot onto Y
      timeline.to(dot, {
        ...initialPosition,
        duration: 0.4,
        ease: "power3.in",
      });

      // 4. Squash the dot on landing
      timeline.to(dot, {
        scaleX: 1.16,
        scaleY: 0.82,
        duration: 0.07,
        ease: "power2.out",
      });

      // Restore the dot's original shape
      timeline.to(dot, {
        scaleX: 1,
        scaleY: 1,
        duration: 0.12,
        ease: "power2.out",
      });

      // 5. Define the jumps in the required order
      const jumps = [
        { index: 1, height: 1, duration: 0.52 }, // E
        { index: 0, height: 0.7, duration: 0.48 }, // N
        { index: 2, height: 0.8, duration: 0.4 }, // T
        { index: 4, height: 0.6, duration: 0.45 }, // F
      ];

      // Animate the dot through each letter using a curved arc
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

        // Squash the dot on landing
        timeline.to(dot, {
          scaleX: 1.12,
          scaleY: 0.86,
          duration: 0.06,
          ease: "power1.out",
        });

        // Restore the dot's original shape
        timeline.to(dot, {
          scaleX: 1,
          scaleY: 1,
          duration: 0.1,
          ease: "power1.out",
        });
      });

      // 6. Jump along a curved arc to the dotless i
      const finalTarget = {
        left: finalPosition.left + 4,
        top: finalPosition.top,
      };

      const finalJumpHeight = wrapper.getBoundingClientRect().height * 0.3;

      const finalProgress = { value: 0 };
      const finalStart = { left: 0, top: 0 };

      timeline.to(finalProgress, {
        value: 1,
        duration: 0.42,
        ease: "none",

        onStart: () => {
          finalStart.left = Number(gsap.getProperty(dot, "left"));
          finalStart.top = Number(gsap.getProperty(dot, "top"));
          finalProgress.value = 0;
        },

        onUpdate: () => {
          const t = finalProgress.value;

          const left =
            finalStart.left + (finalTarget.left - finalStart.left) * t;

          const top =
            finalStart.top +
            (finalTarget.top - finalStart.top) * t -
            4 * finalJumpHeight * t * (1 - t);

          gsap.set(dot, { left, top });
        },

        onComplete: () => {
          gsap.set(dot, {
            left: finalTarget.left,
            top: finalTarget.top,
          });
        },
      });

      // Squash the dot on the final landing
      timeline.to(dot, {
        scaleX: 1.12,
        scaleY: 0.86,
        duration: 0.06,
        ease: "power1.out",
      });

      // Restore the dot's original shape
      timeline.to(dot, {
        scaleX: 1,
        scaleY: 1,
        duration: 0.1,
        ease: "power1.out",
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
        whitespace-nowrap font-heading font-bold text-white text-[clamp(4rem,16vw,16rem)] leading-none tracking-[0.04em]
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
          {letter}
        </span>
      ))}

      {/* Animated yellow dot */}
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
