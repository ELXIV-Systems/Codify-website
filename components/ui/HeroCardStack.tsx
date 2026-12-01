"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import type { CSSProperties } from "react";
import gsap from "gsap";

export type StackItem = { id?: string; value: string; label: string };

export const DEFAULT_ITEMS: StackItem[] = [
  { id: "students", value: "3130", label: "Total Students" },
  { id: "graduates", value: "1550", label: "Graduated Students" },
  { id: "alumni", value: "250+", label: "Working Graduates (Alumni)" },
  { id: "courses", value: "85+", label: "Courses Offered By codify" },
  { id: "mentors", value: "35+", label: "Mentors" },
];

//تنظیمات
export const DEFAULTS = {
  // اندازهٔ کارت
  size: {
    landscape: {
      width: "clamp(10rem, 15vw, 20rem)",
      height: "clamp(9rem, 24vh, 16rem)",
    },
    portrait: {
      width: "min(71.875vw, 28.75rem)",
      height: "clamp(4.59rem, 15.3vh, 9.945rem)",
    },
    radius: 24,
  },

  // اندازه‌های داخل کارت
  content: {
    scale: 1,
    scalePortrait: 0.7,
    valueSize: 0.34,
    valueSizeByWidth: 0.2,
    valueFont: "var(--font-heading, var(--font-poppins))",
    valueWeight: 700,
    valueColor: "#FFCC00E6",
    labelSize: 1.2,
    labelSizeByWidth: 0.085,
    labelTracking: 0.04,
    labelUppercase: true,
    labelColor: "rgba(255, 255, 255, 0.9)",
    padding: 0.08,
    ruleWidth: 0.8,
    ruleThickness: 2,
    gap: 0.04,
    accentColor: "#C40461",
  },

  //  ظاهر شیشه‌ای
  glass: {
    blur: 2,
    saturate: 1,
    tintTop: "rgba(42, 7, 22, 0.62)",
    tintBottom: "rgba(12, 4, 8, 0.72)",
    light: "rgba(196, 4, 97, 0.50)",
    borderColor: "rgba(255, 255, 255, 0.20)",
    highlight: "rgba(255, 255, 255, 0.5)",
    shadow:
      "0 24px 48px -16px rgba(0, 0, 0, 0.8), 0 8px 16px -8px rgba(0, 0, 0, 0.6)",
    background:
      "linear-gradient(to right in oklab, rgba(196, 4, 97, 0.2), rgba(255, 204, 0, 0.2), rgba(196, 4, 97, 0.2))",
  },

  //  کارت‌های پشت کارت جلو
  stack: {
    peekVisible: 0.3,
    peekScale: 0.95,
    peekOverlap: 0.02,
    revealFrom: 0.96,
  },

  //  زمان‌بندی
  timing: {
    hold: 3,
    duration: 2,
  },

  // حرکت یک جابه‌جایی
  motion: {
    ease: "power3.inOut",
    dip: 0.6,
    rise: 0.6,
    lift: 0.6,
    tiltIncoming: -12,
    tiltOutgoing: 12,
    swapAt: 0.5,
    clipOpenFrom: 0.01,
    clipOpenTo: 0.18,
    clipCloseFrom: 0.7,
    contentFadeInFrom: 0.0,
    contentFadeOutTo: 0.99,
    dipPortrait: 0.2,
    risePortrait: 0.2,
  },

  //  دوربین سه‌بعدی
  perspective: 1400,
  perspectiveOrigin: "50% 50%",

  //  ظاهر شدن اولیه
  intro: {
    enabled: true,
    delay: 0.3,
    duration: 0.9,
    offset: 0.12,
    stagger: 0.25,
  },

  //  رفتار
  behavior: {
    pauseOnHover: true,
    pauseOffscreen: true,
    clickToAdvance: true,
    respectReducedMotion: true,
    rebuildOnResize: true,
  },
};

export type CardStackConfig = typeof DEFAULTS;
type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends (infer U)[]
    ? U[]
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

type PlainObject = Record<string, unknown>;

const isPlainObject = (v: unknown): v is PlainObject =>
  typeof v === "object" && v !== null && !Array.isArray(v);

function merge<T>(base: T, extra?: DeepPartial<T>): T {
  if (!extra) return base;

  const baseObj = base as unknown as PlainObject;
  const extraObj = extra as unknown as PlainObject;
  const out: PlainObject = Array.isArray(base)
    ? ([...base] as unknown as PlainObject)
    : { ...baseObj };

  for (const key of Object.keys(extraObj)) {
    const b = baseObj[key];
    const e = extraObj[key];
    if (e === undefined) continue;
    out[key] =
      isPlainObject(b) && isPlainObject(e)
        ? merge(b, e as DeepPartial<PlainObject>)
        : e;
  }
  return out as unknown as T;
}

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

type State = {
  y: number;
  z: number;
  s: number;
  rx: number;
  clip: number;
  a: number;
  c: number;
};

const CLIP_MARGIN = 80;

export default function CardStack({
  items = DEFAULT_ITEMS,
  config,
  className = "",
}: {
  items?: StackItem[];
  config?: DeepPartial<CardStackConfig>;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const slotsRef = useRef<(HTMLDivElement | null)[]>([]);
  const surfacesRef = useRef<(HTMLDivElement | null)[]>([]);
  const contentsRef = useRef<(HTMLDivElement | null)[]>([]);

  const configKey = JSON.stringify(config ?? {});
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const cfg = useMemo(() => merge(DEFAULTS, config), [configKey]);
  const count = items.length;

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || count < 1) return;

    const slots = slotsRef.current.slice(0, count) as HTMLDivElement[];
    const surfaces = surfacesRef.current.slice(0, count) as HTMLDivElement[];
    const contents = contentsRef.current.slice(0, count) as HTMLDivElement[];
    if (
      slots.some((n) => !n) ||
      surfaces.some((n) => !n) ||
      contents.some((n) => !n)
    ) {
      return;
    }

    const N = count;
    const S = cfg.stack;
    const reduce =
      cfg.behavior.respectReducedMotion &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const getMotion = () => {
      const portrait = window.matchMedia("(orientation: portrait)").matches;
      const base = {
        ...cfg.motion,
        dip: portrait ? cfg.motion.dipPortrait : cfg.motion.dip,
        rise: portrait ? cfg.motion.risePortrait : cfg.motion.rise,
      };

      return reduce
        ? {
            ...base,
            dip: 0,
            rise: 0,
            lift: 0,
            tiltIncoming: 0,
            tiltOutgoing: 0,
          }
        : base;
    };
    const D = reduce ? Math.min(cfg.timing.duration, 0.6) : cfg.timing.duration;
    const easeFn = gsap.parseEase(cfg.motion.ease);

    const order = Array.from({ length: N }, (_, i) => i); // order[0] = front card
    let timer: gsap.core.Tween | undefined;
    let tween: gsap.core.Tween | undefined;
    let introTl: gsap.core.Timeline | undefined;
    let ro: ResizeObserver | undefined;
    let io: IntersectionObserver | undefined;
    let roTimer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;
    let transitioning = false;
    let hover = false;
    let offscreen = false;

    let H = 0;
    let W = 0;
    let off = 0;
    let clipPeek = 0;

    const measure = () => {
      H = slots[0].offsetHeight;
      W = slots[0].offsetWidth;
      off = H * (0.5 + S.peekVisible - S.peekScale / 2);
      const topOnScreen = off + H / 2 - (S.peekScale * H) / 2;
      clipPeek = Math.max(
        0,
        (H * (1 - S.peekOverlap) - topOnScreen) / S.peekScale,
      );
    };

    const clipFor = (top: number) =>
      `inset(${top > 0.01 ? top : -CLIP_MARGIN}px -${CLIP_MARGIN}px -${CLIP_MARGIN}px -${CLIP_MARGIN}px)`;

    const put = (k: number, st: State) => {
      gsap.set(slots[k], {
        y: st.y,
        z: st.z,
        scale: st.s,
        rotationX: st.rx,
        force3D: true,
      });
      gsap.set(surfaces[k], { autoAlpha: st.a });
      surfaces[k].style.clipPath = clipFor(st.clip);
      contents[k].style.opacity = String(st.c);
    };

    const frontState = (): State => ({
      y: 0,
      z: 0,
      s: 1,
      rx: 0,
      clip: 0,
      a: 1,
      c: 1,
    });
    const behindState = (visible: boolean): State => ({
      y: off,
      z: 0,
      s: S.peekScale,
      rx: 0,
      clip: clipPeek,
      a: visible ? 1 : 0,
      c: 0,
    });

    const applyRest = () => {
      order.forEach((k, p) => {
        put(k, p === 0 ? frontState() : behindState(p === 1));
        slots[k].style.zIndex = String(N - p);
        slots[k].setAttribute("aria-hidden", p === 0 ? "false" : "true");
      });
    };

    const killAll = () => {
      timer?.kill();
      tween?.kill();
      introTl?.kill();
      transitioning = false;
    };

    const schedule = (delay: number) => {
      timer?.kill();
      if (N < 2 || cancelled) return;
      timer = gsap.delayedCall(delay, runTransition);
      timer.paused(hover || offscreen);
    };

    /* ---------- One swap ---------- */
    function runTransition() {
      if (cancelled || N < 2 || transitioning) return;
      transitioning = true;

      const M = getMotion();
      const A = order[1]; // incoming card (was peeking)
      const B = order[0]; // outgoing card (was in front)
      const C = N > 2 ? order[2] : -1; // card that becomes the new peeking card
      let swapped = false;
      const proxy = { raw: 0 };

      const apply = (u: number) => {
        const sinU = Math.sin(Math.PI * u);

        // Incoming: swings down and toward the viewer, then up onto the front.
        put(A, {
          y: lerp(off, 0, u) + M.dip * H * sinU,
          z: M.lift * H * sinU,
          s: lerp(S.peekScale, 1, u),
          rx: M.tiltIncoming * sinU,
          clip: lerp(clipPeek, 0, smooth(M.clipOpenFrom, M.clipOpenTo, u)),
          a: 1,
          c: smooth(M.contentFadeInFrom, 1, u),
        });

        // Outgoing: swings up and away from the viewer, then into the queue.
        put(B, {
          y: lerp(0, off, u) - M.rise * H * sinU,
          z: -M.lift * H * sinU,
          s: lerp(1, S.peekScale, u),
          rx: M.tiltOutgoing * sinU,
          clip: lerp(0, clipPeek, smooth(M.clipCloseFrom, 1, u)),
          a: N > 2 ? 1 - smooth(M.clipCloseFrom, 1, u) : 1,
          c: 1 - smooth(0, M.contentFadeOutTo, u),
        });

        // Next card appears behind as the new peeking card.
        if (C >= 0) {
          const k = smooth(0.2, 0.9, u);
          put(C, {
            y: off,
            z: 0,
            s: lerp(S.peekScale * S.revealFrom, S.peekScale, k),
            rx: 0,
            clip: clipPeek,
            a: k,
            c: 0,
          });
        }

        // Layer swap while the two cards are apart (no visible pop).
        if (!swapped && u >= M.swapAt) {
          swapped = true;
          slots[A].style.zIndex = String(N + 1);
          slots[B].style.zIndex = "1";
          if (C >= 0) slots[C].style.zIndex = String(N - 1);
        }
      };

      tween = gsap.to(proxy, {
        raw: 1,
        duration: D,
        ease: "none",
        onUpdate: () => apply(easeFn(proxy.raw)),
        onComplete: () => {
          apply(1);
          order.push(order.shift()!);
          applyRest();
          transitioning = false;
          schedule(cfg.timing.hold);
        },
      });
    }

    /* ---------- Build (also used after resize) ---------- */
    const build = (withIntro: boolean) => {
      killAll();
      measure();
      applyRest();

      const I = cfg.intro;
      if (withIntro && I.enabled && !reduce) {
        const front = order[0];
        const peek = N > 1 ? order[1] : -1;

        gsap.set(surfaces[front], { autoAlpha: 0 });
        gsap.set(slots[front], { y: H * I.offset });
        if (peek >= 0) {
          gsap.set(surfaces[peek], { autoAlpha: 0 });
          gsap.set(slots[peek], { y: off + H * I.offset });
        }

        introTl = gsap.timeline({
          delay: I.delay,
          onComplete: () => schedule(cfg.timing.hold),
        });
        introTl
          .to(
            slots[front],
            { y: 0, duration: I.duration, ease: "power3.out" },
            0,
          )
          .to(
            surfaces[front],
            { autoAlpha: 1, duration: I.duration * 0.8, ease: "power2.out" },
            0,
          );
        if (peek >= 0) {
          introTl
            .to(
              slots[peek],
              { y: off, duration: I.duration, ease: "power3.out" },
              I.stagger,
            )
            .to(
              surfaces[peek],
              { autoAlpha: 1, duration: I.duration * 0.8, ease: "power2.out" },
              I.stagger,
            );
        }
      } else {
        schedule(cfg.timing.hold);
      }
    };

    const canHover = window.matchMedia("(hover: hover)").matches;
    const onEnter = () => {
      hover = true;
      timer?.paused(true);
    };
    const onLeave = () => {
      hover = false;
      timer?.paused(offscreen);
    };
    const onClick = () => {
      if (!cfg.behavior.clickToAdvance || transitioning || introTl?.isActive())
        return;
      timer?.kill();
      runTransition();
    };

    if (cfg.behavior.pauseOnHover && canHover) {
      root.addEventListener("pointerenter", onEnter);
      root.addEventListener("pointerleave", onLeave);
    }
    root.addEventListener("click", onClick);

    if (cfg.behavior.pauseOffscreen && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        ([entry]) => {
          offscreen = !entry.isIntersecting;
          timer?.paused(hover || offscreen);
        },
        { threshold: 0.1 },
      );
      io.observe(root);
    }

    build(true);

    if (cfg.behavior.rebuildOnResize) {
      ro = new ResizeObserver(() => {
        clearTimeout(roTimer);
        roTimer = setTimeout(() => {
          if (cancelled) return;
          if (
            Math.abs(slots[0].offsetHeight - H) < 1 &&
            Math.abs(slots[0].offsetWidth - W) < 1
          ) {
            return;
          }
          build(false);
        }, 120);
      });
      ro.observe(root);
    }

    return () => {
      cancelled = true;
      clearTimeout(roTimer);
      killAll();
      ro?.disconnect();
      io?.disconnect();
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("click", onClick);
      gsap.killTweensOf([...slots, ...surfaces]);
    };
  }, [cfg, count]);

  const g = cfg.glass;
  const c = cfg.content;
  const L = cfg.size.landscape;
  const P = cfg.size.portrait ?? L;

  const css = `
  .codify-card-stack {
    --cs-w: ${L.width};
    --cs-h: ${L.height};
    --cs-k: ${c.scale};
  }

  @media (orientation: portrait) {
    .codify-card-stack {
      --cs-w: ${P.width};
      --cs-h: ${P.height};
      --cs-k: ${c.scalePortrait};
    }
  }

  @media (min-width: 2400px) and (orientation: landscape) {
    .codify-card-stack {
      --cs-w: clamp(12.75rem, 19.125vw, 25.5rem);
      --cs-h: clamp(11.475rem, 30.6vh, 20.4rem);
    }
  }
`;

  const surfaceStyle: CSSProperties = {
    borderRadius: cfg.size.radius,
    background:
      g.background ||
      `radial-gradient(120% 80% at 0% 0%, ${g.light}, transparent 60%), linear-gradient(to bottom, ${g.tintTop}, ${g.tintBottom})`,
    border: `1px solid ${g.borderColor}`,
    boxShadow: `inset 0 1px 0 ${g.highlight}, ${g.shadow}`,
    backdropFilter: `blur(${g.blur}px) saturate(${g.saturate})`,
    WebkitBackdropFilter: `blur(${g.blur}px) saturate(${g.saturate})`,
    opacity: 0,
  };

  const contentStyle: CSSProperties = {
    padding: `calc(var(--cs-h) * ${c.padding})`,
    opacity: 0,
  };

  const valueStyle: CSSProperties = {
    fontFamily: c.valueFont,
    fontWeight: c.valueWeight,
    fontSize: `calc(min(calc(var(--cs-h) * ${c.valueSize}), calc(var(--cs-w) * ${c.valueSizeByWidth})) * var(--cs-k))`,
    lineHeight: 1,
    letterSpacing: "-0.02em",
    color: c.valueColor,
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
  };

  const ruleStyle: CSSProperties = {
    width: `calc(var(--cs-h) * ${c.ruleWidth})`,
    maxWidth: "100%",
    height: `${c.ruleThickness}px`,
    flexShrink: 0,
    margin: `calc(var(--cs-h) * ${c.gap}) 0`,
    background: c.accentColor,
    borderRadius: 999,
  };

  const labelStyle: CSSProperties = {
    fontSize: `calc(min(calc(var(--cs-h) * ${c.labelSize}), calc(var(--cs-w) * ${c.labelSizeByWidth})) * var(--cs-k))`,
    fontWeight: 500,
    lineHeight: 1.25,
    letterSpacing: `${c.labelTracking}em`,
    textTransform: c.labelUppercase ? "uppercase" : "none",
    color: c.labelColor,
  };

  return (
    <>
      <style>{css}</style>
      <div
        ref={rootRef}
        style={{
          width: "var(--cs-w)",
          height: `calc(var(--cs-h) * ${1 + cfg.stack.peekVisible})`,
          perspective: `${cfg.perspective}px`,
          perspectiveOrigin: cfg.perspectiveOrigin,
        }}
        className={`
          codify-card-stack relative ${className}
        `}
      >
        {items.map((item, i) => (
          <div
            key={item.id ?? `${item.label}-${i}`}
            ref={(el) => {
              slotsRef.current[i] = el;
            }}
            style={{
              width: "100%",
              height: "var(--cs-h)",
              transformOrigin: "50% 50%",
              willChange: "transform",
            }}
            className="
              absolute left-0 top-0
            "
          >
            <div
              ref={(el) => {
                surfacesRef.current[i] = el;
              }}
              style={surfaceStyle}
              className="
                overflow-hidden
                absolute inset-0
              "
            >
              <div
                ref={(el) => {
                  contentsRef.current[i] = el;
                }}
                style={contentStyle}
                className="
                  flex flex-col
                  h-full w-full
                  text-center
                  items-center justify-center
                "
              >
                <span style={valueStyle}>{item.value}</span>
                <span aria-hidden="true" style={ruleStyle} />
                <span
                  style={labelStyle}
                  className="
                    text-balance
                  "
                >
                  {item.label}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
