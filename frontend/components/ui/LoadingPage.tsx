"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/* ==========================================================================
   SETTINGS — تنظیمات
   ========================================================================== */
const COLORS = {
  yellow: "#FFCC00", // gradient start — شروع گرادیانت
  pink: "#C40461", // gradient end — پایان گرادیانت
  purple: "#6007B1",
  lilac: "#9D4EDD",
  white: "#FFFFFF",
  orange: "#FF9100",
};

const LETTERS = ["N", "E", "T", "ı", "F", "Y"] as const;
const I_INDEX = 3;

type Props = {
  /** Called when the exit animation finishes — start the hero animation here. */
  onComplete?: () => void;
  /** Minimum time (seconds) the loader stays visible. حداقل زمان نمایش */
  minDuration?: number;
};

export default function LoadingPage({ onComplete, minDuration = 2 }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const dot = dotRef.current;
    const card = cardRef.current;
    const bar = barRef.current;
    const counter = counterRef.current;
    const word = wordRef.current;
    if (!root || !dot || !card || !bar || !counter || !word) return;

    const letters = Array.from(word.querySelectorAll("[data-letter]"));
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const prog = { v: 0 };
    let minDone = false;
    let assetsDone = false;
    let exiting = false;

    const paint = () => {
      bar.style.transform = `scaleX(${prog.v / 100})`;
      counter.textContent = String(Math.round(prog.v));
    };

    const ctx = gsap.context(() => {
      gsap.set(dot, { xPercent: -50 });

      /* ---------- Intro ---------- */
      gsap.from(letters, {
        autoAlpha: 0,
        y: "0.25em",
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
      });
      gsap.from(card, {
        autoAlpha: 0,
        y: 24,
        duration: 0.7,
        delay: 0.3,
        ease: "power3.out",
      });

      /* ---------- Bouncing dot (loop) ---------- */
      if (!reduce) {
        gsap
          .timeline({ repeat: -1, defaults: { transformOrigin: "50% 100%" } })
          .to(dot, {
            y: "-0.7em",
            scaleX: 0.88,
            scaleY: 1.18,
            duration: 0.38,
            ease: "power3.out",
          })
          .to(dot, {
            y: 0,
            scaleX: 0.94,
            scaleY: 1.1,
            duration: 0.3,
            ease: "power3.in",
          })
          .to(dot, {
            scaleX: 1.2,
            scaleY: 0.78,
            duration: 0.06,
            ease: "power2.out",
          })
          .to(dot, {
            scaleX: 1,
            scaleY: 1,
            duration: 0.4,
            ease: "elastic.out(1, 0.4)",
          });
      }

      /* ---------- Exit ---------- */
      const exit = () => {
        if (exiting) return;
        exiting = true;
        gsap
          .timeline({
            onComplete: () => {
              document.body.style.overflow = prevOverflow;
              setDone(true);
              onComplete?.();
            },
          })
          .to(dot, {
            boxShadow: `0 0 0.35em 0.1em ${COLORS.yellow}`,
            duration: 0.3,
            ease: "sine.out",
          })
          .to([card, letters], {
            autoAlpha: 0,
            y: -20,
            duration: 0.45,
            stagger: 0.03,
            ease: "power2.in",
          })
          .to(
            root,
            { yPercent: -100, duration: 0.9, ease: "power4.inOut" },
            "-=0.1",
          );
      };

      /* ---------- Progress ---------- */
      const tryFinish = () => {
        if (!minDone || !assetsDone) return;
        gsap.to(prog, {
          v: 100,
          duration: 0.5,
          ease: "power2.out",
          onUpdate: paint,
          onComplete: () => gsap.delayedCall(0.25, exit),
        });
      };

      gsap.to(prog, {
        v: 90,
        duration: minDuration,
        ease: "power1.out",
        onUpdate: paint,
        onComplete: () => {
          minDone = true;
          tryFinish();
        },
      });

      // Wait for fonts + full page load.
      Promise.all([
        document.fonts.ready,
        new Promise<void>((res) => {
          if (document.readyState === "complete") res();
          else window.addEventListener("load", () => res(), { once: true });
        }),
      ]).then(() => {
        assetsDone = true;
        tryFinish();
      });
    }, root);

    return () => {
      ctx.revert();
      document.body.style.overflow = prevOverflow;
    };
  }, [minDuration, onComplete]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading"
      style={{
        background: `
          radial-gradient(60% 50% at 12% 95%, ${COLORS.purple}55 0%, transparent 70%),
          radial-gradient(50% 45% at 90% 8%, ${COLORS.pink}40 0%, transparent 70%),
          radial-gradient(40% 35% at 50% 55%, ${COLORS.orange}12 0%, transparent 70%),
          #0A0510`,
      }}
      className="
        z-[9999] flex flex-col overflow-hidden
        fixed inset-0 items-center justify-center
      "
    >
      {/* Wordmark — same look as the hero */}
      <div
        ref={wordRef}
        aria-hidden="true"
        style={{ fontSize: "clamp(40px, 8vw, 120px)", columnGap: "0.3em" }}
        className="
          inline-flex
          whitespace-nowrap font-heading font-bold leading-none text-white/90
          relative
        "
      >
        {LETTERS.map((l, i) => (
          <span
            key={i}
            data-letter
            className="
              inline-block
              relative
            "
          >
            {i === I_INDEX ? (
              <span
                aria-hidden
                style={{
                  width: "0.13em",
                  height: "0.46em",
                  borderRadius: "0.05em",
                  marginInline: "0.1em",
                  background: "currentColor",
                }}
                className="
                  inline-block
                  align-baseline
                "
              />
            ) : (
              l
            )}
            {i === I_INDEX && (
              <span
                ref={dotRef}
                style={{
                  left: "50%",
                  top: "0em",
                  width: "0.14em",
                  height: "0.14em",
                  background: "#FFCC00E6",
                }}
                className="
                  rounded-full
                  absolute
                "
              />
            )}
          </span>
        ))}
      </div>

      {/* Glass card with gradient — same style as menu / stat cards */}
      <div
        ref={cardRef}
        style={{
          background: `linear-gradient(135deg, ${COLORS.yellow}26 0%, ${COLORS.pink}4D 100%)`,
          border: "1px solid rgba(255,255,255,0.18)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          boxShadow: "0 8px 40px rgba(96,7,177,0.25)",
        }}
        className="
          w-[min(88vw,360px)]
          mt-14 px-8 py-6
          text-center
          rounded-3xl
        "
      >
        <div
          style={{ color: COLORS.yellow }}
          className="
            font-heading text-5xl font-semibold
          "
        >
          <span ref={counterRef}>0</span>%
        </div>

        {/* Track + gradient bar (like the line under "250+") */}
        <div
          className="
            overflow-hidden
            h-[3px] w-full
            mt-4
            bg-white/15
            rounded-full
          "
        >
          <div
            ref={barRef}
            style={{
              transform: "scaleX(0)",
              background: `linear-gradient(90deg, ${COLORS.yellow}, ${COLORS.pink})`,
            }}
            className="
              h-full w-full
              rounded-full
              origin-left
            "
          />
        </div>

        <p
          className="
            mt-4
            text-xs font-medium tracking-[0.25em] text-white/80
            uppercase
          "
        >
          Loading
        </p>
      </div>
    </div>
  );
}
