"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import type { CSSProperties } from "react";
import gsap from "gsap";

/* ==========================================================================
   محتوا
   ========================================================================== */
export type StackItem = { id?: string; value: string; label: string };

export const DEFAULT_ITEMS: StackItem[] = [
  { id: "students", value: "3130", label: "Total Students" },
  { id: "graduates", value: "1550", label: "Graduated Students" },
  { id: "alumni", value: "250+", label: "Working Graduates (Alumni)" },
  { id: "courses", value: "85+", label: "Courses Offered By Netify" },
  { id: "mentors", value: "35+", label: "Mentors" },
];

/* ==========================================================================
   تنظیمات
   --------------------------------------------------------------------------
   زمان‌ها بر حسب ثانیه و زاویه‌ها بر حسب درجه هستند.
   مقدارهایی که «ضریبی از ارتفاع کارت» توصیف شده‌اند، همراه با اندازهٔ کارت
   تغییر می‌کنند؛ پس ظاهر انیمیشن در هر اندازه‌ای یکسان می‌ماند.
   اندازه‌ها مقدار CSS هستند: برای اندازهٔ ثابت از "320px" و برای اندازهٔ
   ریسپانسیو از clamp() یا vw / vh / rem استفاده کن.
   زمان یک دور کامل = timing.hold + timing.duration
   ========================================================================== */
export const DEFAULTS = {
  // ---- اندازهٔ کارت ----
  size: {
    landscape: {
      width: "clamp(10rem, 15vw, 20rem)", // عرض کارت در حالت افقی
      height: "clamp(9rem, 24vh, 16rem)", // ارتفاع کارت در حالت افقی
    },
    portrait: {
      width: "min(71.875vw, 28.75rem)", // عرض کارت در حالت عمودی (موبایل)
      height: "clamp(4.59rem, 15.3vh, 9.945rem)", // ارتفاع کارت در حالت عمودی
    },
    radius: 24, // گردی گوشه‌های کارت (پیکسل)
  },

  // ---- داخل کارت (نسبت‌ها «ضریبی از ارتفاع کارت» هستند، مگر خلافش گفته شود) ----
  content: {
    scale: 1, // ضریب کلی اندازهٔ فونت عدد و برچسب در حالت افقی (۱ = بدون تغییر)
    scalePortrait: 0.7, // ضریب کلی اندازهٔ فونت عدد و برچسب در حالت عمودی (موبایل)
    valueSize: 0.34, // اندازهٔ فونت عدد
    valueSizeByWidth: 0.2, // سقف اندازهٔ فونت عدد، به‌صورت ضریبی از عرض کارت (از بیرون زدن عددهای بلند جلوگیری می‌کند)
    valueFont: "var(--font-heading, var(--font-poppins))", // فونت عدد
    valueWeight: 700, // ضخامت فونت عدد
    valueColor: "#FFCC00E6", // رنگ عدد
    labelSize: 1.2, // اندازهٔ فونت برچسب
    labelSizeByWidth: 0.085, // سقف اندازهٔ فونت برچسب، به‌صورت ضریبی از عرض کارت (از بیرون زدن کلمه‌های بلند جلوگیری می‌کند)
    labelTracking: 0.04, // فاصلهٔ بین حروف برچسب (em)
    labelUppercase: true, // true = حروف بزرگ (فقط برای برچسب‌های کوتاه مناسب است)
    labelColor: "rgba(255, 255, 255, 0.9)", // رنگ برچسب
    padding: 0.08, // فاصلهٔ داخلی کارت
    ruleWidth: 0.8, // عرض خط تزئینی، ضریبی از ارتفاع کارت
    ruleThickness: 2, // ضخامت خط تزئینی، بر حسب پیکسل
    gap: 0.04, // فاصلهٔ خط و برچسب، ضریبی از ارتفاع کارت
    accentColor: "#C40461", // رنگ خط تزئینی
  },

  // ---- ظاهر شیشه‌ای ----
  // فقط کارت جلو نوشته دارد؛ پس شیشه می‌تواند شفاف بماند، بدون اینکه
  // نوشتهٔ کارت‌های پشتی با آن قاطی شود.
  glass: {
    blur: 2, // میزان تاری پشت شیشه (پیکسل). اگر گوشی فریم از دست داد، کمترش کن
    saturate: 1, // پررنگ‌تر شدن رنگ‌های پشت شیشه
    tintTop: "rgba(42, 7, 22, 0.62)", // رنگ شیشه در بالا (آلفای بیشتر = کم‌شفاف‌تر)
    tintBottom: "rgba(12, 4, 8, 0.72)", // رنگ شیشه در پایین
    light: "rgba(196, 4, 97, 0.50)", // نور سرخابی از گوشهٔ بالا-چپ
    borderColor: "rgba(255, 255, 255, 0.20)", // رنگ حاشیهٔ کارت
    highlight: "rgba(255, 255, 255, 0.5)", // خط نازک روشن لبهٔ بالای کارت
    shadow:
      "0 24px 48px -16px rgba(0, 0, 0, 0.8), 0 8px 16px -8px rgba(0, 0, 0, 0.6)", // سایهٔ کارت
    background:
      "linear-gradient(to right in oklab, rgba(196, 4, 97, 0.2), rgba(255, 204, 0, 0.2), rgba(196, 4, 97, 0.2))", // پس‌زمینهٔ دلخواه (اگر خالی باشد از tintTop و tintBottom و light استفاده می‌شود)
  },

  // ---- کارت‌های پشت کارت جلو ----
  stack: {
    peekVisible: 0.3, // مقدار بیرون بودن لبهٔ کارت بعدی زیر کارت جلو (ضریبی از ارتفاع کارت)
    peekScale: 0.93, // اندازهٔ کارت‌های پشتی (کوچک‌تر = عمق بیشتر)
    peekOverlap: 0.02, // میزان رفتن نوار لبه به زیر کارت جلو (ضریبی از ارتفاع کارت)
    revealFrom: 0.96, // کارت بعد از کارت پشتی با این اندازه شروع به بزرگ شدن می‌کند
  },

  // ---- زمان‌بندی ----
  timing: {
    hold: 3, // مدت ماندن کارت جلو
    duration: 2, // مدت یک جابه‌جایی
  },

  // ---- حرکت یک جابه‌جایی ----
  motion: {
    ease: "power3.inOut", //  نرمی حرکت. "sine.inOut" نرم‌تر و "expo.inOut" نمایشی‌تر است
    dip: 0.6, // میزان پایین رفتن کارت ورودی در مسیرش (ضریبی از ارتفاع کارت)
    rise: 0.6, // میزان بالا رفتن کارت خروجی در مسیرش (ضریبی از ارتفاع کارت)
    lift: 0.6, // میزان نزدیک و دور شدن کارت‌ها از بیننده (ضریبی از ارتفاع کارت)
    tiltIncoming: -12, // چرخش کارت ورودی در وسط حرکت (منفی = لبهٔ بالا به سمت بیننده)
    tiltOutgoing: 12, // چرخش کارت خروجی در وسط حرکت
    swapAt: 0.5, // لحظه‌ای که کارت ورودی جلوتر از کارت خروجی قرار می‌گیرد (۰ تا ۱)
    clipOpenFrom: 0, // شروع باز شدن کارت ورودی از حالت نوار (۰ تا ۱)
    clipOpenTo: 0.18, // پایان باز شدن کارت ورودی از حالت نوار (۰ تا ۱)
    clipCloseFrom: 0.7, // شروع جمع شدن کارت خروجی به حالت نوار (۰ تا ۱)
    contentFadeInFrom: 0.0, // لحظهٔ شروع ظاهر شدن نوشتهٔ کارت ورودی
    contentFadeOutTo: 0.99, // لحظه‌ای که نوشتهٔ کارت خروجی کاملاً محو شده است
    dipPortrait: 0.2, // میزان پایین رفتن کارت ورودی در حالت عمودی (موبایل)
    risePortrait: 0.2, // میزان بالا رفتن کارت خروجی در حالت عمودی (موبایل)
  },

  // ---- دوربین سه‌بعدی ----
  perspective: 1400, // پیکسل. کمتر = سه‌بعدی‌تر
  perspectiveOrigin: "50% 50%", // نقطهٔ دید دوربین

  // ---- ظاهر شدن اولیه ----
  intro: {
    enabled: true, // روشن یا خاموش کردن انیمیشن ورود
    delay: 0.3, // تأخیر شروع
    duration: 0.9, // مدت ورود
    offset: 0.12, // کارت‌ها از این فاصله پایین‌تر بالا می‌آیند (ضریبی از ارتفاع کارت)
    stagger: 0.25, // تأخیر ورود کارت دوم
  },

  // ---- رفتار ----
  behavior: {
    pauseOnHover: true, // با قرار گرفتن ماوس روی کارت‌ها، جابه‌جایی بعدی منتظر می‌ماند
    pauseOffscreen: true, // وقتی کارت‌ها از دید خارج‌اند، جابه‌جایی انجام نمی‌شود
    clickToAdvance: true, // با کلیک روی کارت‌ها، فوراً جابه‌جا شود
    respectReducedMotion: true, // اگر کاربر کاهش حرکت خواسته باشد، جابه‌جایی به محو شدن ساده تبدیل می‌شود
    rebuildOnResize: true, // با تغییر اندازهٔ صفحه، همه‌چیز دوباره محاسبه شود
  },
};

/* ========================================================================== */

export type CardStackConfig = typeof DEFAULTS;
type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends (infer U)[]
    ? U[]
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

function merge<T>(base: T, extra?: DeepPartial<T>): T {
  if (!extra) return base;
  const out: any = Array.isArray(base) ? [...(base as any)] : { ...base };
  for (const key of Object.keys(extra) as (keyof T)[]) {
    const b: any = (base as any)[key];
    const e: any = (extra as any)[key];
    if (e === undefined) continue;
    out[key] =
      b && typeof b === "object" && !Array.isArray(b) && typeof e === "object"
        ? merge(b, e)
        : e;
  }
  return out;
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
  s: number; // scale
  rx: number; // rotationX
  clip: number; // px cut from the top of the card (0 = whole card)
  a: number; // card opacity
  c: number; // text opacity
};

const CLIP_MARGIN = 80; // keeps the shadow visible outside the clip box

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

    // Motion settings are read at the start of every swap, so rotating the
    // phone applies the right (portrait / landscape) values without a reload.
    const getMotion = () => {
      const portrait = window.matchMedia("(orientation: portrait)").matches;
      const base = {
        ...cfg.motion,
        dip: portrait ? cfg.motion.dipPortrait : cfg.motion.dip,
        rise: portrait ? cfg.motion.risePortrait : cfg.motion.rise,
      };
      // With reduced motion the swap becomes a simple crossfade.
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

    let order = Array.from({ length: N }, (_, i) => i); // order[0] = front card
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
    let off = 0; // vertical offset of the cards behind
    let clipPeek = 0; // top cut that leaves only the visible strip

    /* ---------- Measure once (never per frame) ---------- */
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

    /* ---------- Write one card state ---------- */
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

    /* ---------- Resting layout ---------- */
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

    /* ---------- Interaction ---------- */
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

  /* ---------- Render ---------- */
  const g = cfg.glass;
  const c = cfg.content;
  const L = cfg.size.landscape;
  const P = cfg.size.portrait ?? L; // falls back to the landscape size if portrait is missing

  // --cs-w / --cs-h: card size, --cs-k: overall font scale (switches with orientation)
  const css = `
    .netify-card-stack{--cs-w:${L.width};--cs-h:${L.height};--cs-k:${c.scale};}
    @media (orientation: portrait){
      .netify-card-stack{--cs-w:${P.width};--cs-h:${P.height};--cs-k:${c.scalePortrait};}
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
          netify-card-stack relative ${className}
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
