// "use client";

// import { useLayoutEffect, useMemo, useRef } from "react";
// import gsap from "gsap";

// /* ==========================================================================
//    SETTINGS
//    ---------------------------------------------------------------------------
//    Distances and heights are in "em" (relative to the font size), so the whole
//    animation scales together when the font size changes.
//    Times are in seconds.
//    Settings ending in "Portrait" apply to tall screens (phones). The values are
//    blended smoothly between landscape and portrait based on screen aspect ratio
//    (see "responsive" below), so there is no sudden jump at a breakpoint.
//    ========================================================================== */
// export const DEFAULTS = {
//   // ---- Appearance ----
//   letterGap: 0.3, // gap between letters in em (landscape); about half a letter
//   letterGapPortrait: 0.4, // gap between letters in em (portrait)
//   dotSize: 0.12, // dot diameter in em
//   dotColor: "#facc15",

//   // ---- Automatic font size (fit) ----
//   // The font size is computed from the real width of the word so that it
//   // always fits on screen.
//   fit: {
//     enabled: true,
//     container: "viewport", // "viewport" = page width | "parent" = parent element width
//     fill: 0.75, // share of the width used in landscape (about the size of the old desktop look)
//     fillPortrait: 0.9, // share of the width used in portrait
//     minPx: 24, // smallest allowed font size
//     maxPx: 1400, // largest allowed font size (very large screens)
//     maxHeightRatio: 0.4, // font size never exceeds this share of the screen height
//   },

//   // ---- Vertical position ----
//   // Raise (positive) or lower (negative) the wordmark relative to where your
//   // layout places it. Both values are added together.
//   // Tip: remove fixed pixel offsets (like -mb-24) from your own markup and
//   // control the position here instead; em values scale with the font size.
//   position: {
//     liftEm: 0, // landscape: raise by N em
//     liftEmPortrait: 0, // portrait: raise by N em
//     liftVh: 0, // landscape: raise by N% of the visible screen height
//     liftVhPortrait: 0, // portrait: raise by N% of the visible screen height
//   },

//   // ---- Safety guards (keep everything on screen) ----
//   safety: {
//     keepInViewX: true, // shrink the font if the word is wider than the screen
//     sideMarginPx: 8, // minimum space on the left and right edges
//     keepInViewBottom: true, // lift the wordmark if its bottom goes below the first screen
//     bottomMarginEm: 0.2, // minimum space between letter baseline and screen bottom (em)
//     bottomMarginPx: 0, // extra fixed space at the bottom (px), added to the value above
//     keepInViewTop: true, // limit jump and drop heights so the dot never leaves the top
//     topMarginPx: 12, // minimum space at the top (set to your fixed header height if needed)
//   },

//   // ---- Landscape / portrait behavior ----
//   responsive: {
//     landscapeAspect: 1.2, // width / height above this = fully landscape
//     portraitAspect: 0.8, // width / height below this = fully portrait
//     portraitJumpScale: 2, // jump height multiplier in portrait (landscape = 1)
//     portraitDropScale: 1.5, // first drop height multiplier in portrait
//     scaleDuration: true, // higher jumps take slightly longer (more natural)
//   },

//   // ---- Global timing ----
//   speed: 1, // 1 = normal, 0.5 = half speed (for testing), 2 = double speed
//   startDelay: 0.15, // seconds before the animation starts

//   // ---- Letter reveal ----
//   reveal: {
//     duration: 0.65,
//     stagger: 0.035,
//     offset: 0.12, // letters rise from N em below their final position
//   },

//   // ---- First drop onto Y ----
//   drop: {
//     height: 1.8, // start height above Y in em (landscape)
//     duration: 0.45,
//   },

//   // ---- Jumps, in order ----
//   // letter: target index -> N=0  E=1  T=2  ı=3  F=4  Y=5
//   // height: apex height above the highest landing point in em (landscape)
//   // duration: jump time in seconds (landscape)
//   jumps: [
//     { letter: 1, height: 1.3, duration: 0.52 }, // E
//     { letter: 0, height: 0.9, duration: 0.46 }, // N
//     { letter: 2, height: 0.8, duration: 0.4 }, // T
//     { letter: 4, height: 0.6, duration: 0.36 }, // F
//     { letter: 3, height: 0.45, duration: 0.55 }, // ı (final jump)
//   ],

//   // ---- Landing point ----
//   landing: {
//     gap: 0.04, // space between the dot and the top of capital letters (em)
//     dotGap: 0.1, // space between the dot and the top of the dotless i stem (em)
//     centerOnInk: true, // center on the visible glyph shape instead of the letter box
//     // Manual fine tuning per letter (em), in order: N E T ı F Y
//     // positive = right / down, negative = left / up
//     offsetX: [0, 0, 0, 0, 0, 0],
//     offsetY: [0, 0, 0, 0, 0, 0],
//   },

//   // ---- Motion feel (squash and stretch) ----
//   motion: {
//     anticipation: 0.04, // short pause in the squashed pose before a jump (0 = none)
//     riseRatio: 0.45, // share of the jump time spent going up
//     riseEase: "power3.out",
//     fallEase: "power3.in",
//     stretchX: 0.88, // stretch while rising
//     stretchY: 1.18,
//     fallScaleX: 0.94, // dot shape while falling
//     fallScaleY: 1.1,
//     landSquashX: 1.2, // squash on landing
//     landSquashY: 0.78,
//     landDuration: 0.06,
//     recoverDuration: 0.4, // springy recovery of the final landing
//     elasticity: 0.4, // lower = springier
//   },

//   // ---- Letter reaction to the landing ----
//   letterReaction: {
//     enabled: true,
//     push: 0.05, // how far the letter is pressed down (em)
//     squashY: 0.94, // how much the letter is squashed
//     recover: 0.55, // springy recovery time of the letter
//   },

//   // ---- Motion trail ----
//   trail: {
//     enabled: true,
//     count: 3, // number of ghost dots
//     lagMs: 28, // time gap between ghosts in milliseconds
//     opacity: 0.3, // opacity of the nearest ghost
//   },

//   // ---- Final glow ----
//   glow: {
//     enabled: true,
//     size: 0.35, // glow size in em
//     duration: 0.6,
//   },

//   // ---- Behavior ----
//   respectReducedMotion: true, // show only the final state if the user prefers reduced motion
//   rebuildOnResize: true, // recalculate on resize and rotation
// };

// /* ========================================================================== */

"use client";
import { useLayoutEffect, useMemo, useRef } from "react";
import gsap from "gsap";
/* ==========================================================================
   SETTINGS — تنظیمات انیمیشن
   Distances and heights are in "em" (relative to the font size).
   فاصله‌ها و ارتفاع‌ها برحسب em هستند و با اندازه فونت تغییر می‌کنند.
   Times are in seconds.
   زمان‌ها برحسب ثانیه هستند.
   Settings ending in "Portrait" apply to tall screens (phones).
   تنظیمات دارای Portrait مخصوص صفحه‌های عمودی، مانند موبایل هستند.
   The values are blended smoothly between landscape and portrait.
   مقادیر بین حالت افقی و عمودی به‌صورت تدریجی تغییر می‌کنند.
   ========================================================================== */

export const DEFAULTS = {
  // ---- Appearance — ظاهر ----
  letterGap: 0.3, // Gap between letters in landscape (em).
  // فاصله حروف در حالت افقی
  letterGapPortrait: 0.4, // Gap between letters in portrait (em).
  // فاصله حروف در حالت عمودی
  dotSize: 0.18, // Dot diameter in em.
  // قطر نقطه متناسب با اندازه فونت
  dotColor: "#FFCC00E6", // Dot color.
  // رنگ نقطه زرد

  // ---- Automatic font size (fit) — تنظیم خودکار اندازه فونت ----
  // The font size is computed from the real width of the word.
  // اندازه فونت بر اساس عرض واقعی کلمه محاسبه می‌شود.
  fit: {
    enabled: true, // Enable automatic font sizing.
    // فعال‌سازی تنظیم خودکار اندازه فونت
    container: "viewport", // "viewport" = page width | "parent" = parent width.
    // مبنای محاسبه: عرض صفحه یا والد
    fill: 0.75, // Width share used in landscape.
    // درصد عرض صفحه در حالت افقی
    fillPortrait: 0.9, // Width share used in portrait.
    // درصد عرض صفحه در حالت عمودی
    minPx: 24, // Smallest allowed font size.
    // حداقل اندازه فونت برحسب پیکسل
    maxPx: 1400, // Largest allowed font size.
    // حداکثر اندازه فونت برحسب پیکسل
    maxHeightRatio: 0.4, // Maximum font size relative to screen height.
    // محدودیت اندازه فونت بر اساس ارتفاع صفحه
  },
  // ---- Vertical position — موقعیت عمودی ----
  // Raise (positive) or lower (negative) the wordmark.
  // مقدار مثبت کلمه را بالا و مقدار منفی آن را پایین می‌برد.
  // Both values are added together.
  // هر دو مقدار با هم جمع می‌شوند.
  // Remove fixed pixel offsets from your own markup.
  // بهتر است جابه‌جایی‌های ثابت پیکسلی را از JSX حذف کنی.
  position: {
    liftEm: 0, // Vertical shift in landscape (em).
    // جابه‌جایی عمودی در حالت افقی
    liftEmPortrait: 0, // Vertical shift in portrait (em).
    // جابه‌جایی عمودی در حالت عمودی
    liftVh: -2, // Vertical shift relative to screen height.
    // جابه‌جایی بر اساس درصد ارتفاع صفحه
    liftVhPortrait: 0, // Vertical shift relative to screen height in portrait.
    // جابه‌جایی بر اساس ارتفاع صفحه در حالت عمودی
  },

  // ---- Safety guards — محدودیت‌های ایمنی برای دیده‌شدن کامل ----
  safety: {
    keepInViewX: true, // Shrink the font if the word exceeds screen width.
    // کوچک‌کردن فونت در صورت بیرون‌زدن کلمه از عرض صفحه
    sideMarginPx: 8, // Minimum margin on both sides.
    // حداقل فاصله از لبه‌های چپ و راست
    keepInViewBottom: true, // Keep the wordmark above the screen bottom.
    // جلوگیری از خارج‌شدن کلمه از پایین صفحه
    bottomMarginEm: 0, // Minimum bottom margin in em.
    // حداقل فاصله از پایین صفحه برحسب em
    bottomMarginPx: 0, // Additional fixed bottom margin.
    // فاصله اضافی از پایین برحسب پیکسل
    keepInViewTop: true, // Keep the dot inside the top of the screen.
    // جلوگیری از خروج نقطه از بالای صفحه هنگام پرش
    topMarginPx: 12, // Minimum top margin or header clearance.
    // حداقل فاصله از بالا یا فضای لازم برای هدر
  },

  // ---- Landscape / portrait behavior — رفتار در حالت افقی و عمودی ----
  responsive: {
    landscapeAspect: 1.2, // Aspect ratio above which landscape is fully applied.
    // نسبت عرض به ارتفاع برای حالت کاملاً افقی
    portraitAspect: 0.8, // Aspect ratio below which portrait is fully applied.
    // نسبت عرض به ارتفاع برای حالت کاملاً عمودی
    portraitJumpScale: 2, // Jump height multiplier in portrait.
    // ضریب افزایش ارتفاع پرش در حالت عمودی
    portraitDropScale: 1.5, // Initial drop height multiplier in portrait.
    // ضریب افزایش ارتفاع سقوط اولیه در حالت عمودی
    scaleDuration: true, // Make higher jumps take slightly longer.
    // طولانی‌ترشدن زمان پرش‌های بلندتر
  },

  // ---- Global timing — زمان‌بندی کلی ----
  speed: 1, // 1 = normal, 0.5 = half speed, 2 = double speed.
  // سرعت کلی انیمیشن
  startDelay: 0.15, // Delay before the animation starts (seconds).
  // مکث قبل از شروع انیمیشن
  // ---- Letter reveal — نمایش تدریجی حروف ----
  reveal: {
    duration: 0.65, // Duration of each letter's reveal.
    // مدت‌زمان نمایش هر حرف
    stagger: 0.099, // Delay between the start of each letter's animation.
    // فاصله زمانی شروع انیمیشن حروف
    offset: 0.12, // Initial vertical offset in em.
    // فاصله عمودی اولیه حروف پیش از ظاهرشدن
  },

  // ---- First drop onto Y — اولین سقوط نقطه روی Y ----
  drop: {
    height: 20, // Initial drop height above Y in em.
    // ارتفاع شروع سقوط بالای حرف Y
    duration: 0.45, // Duration of the first drop (seconds).
    // مدت‌زمان سقوط اولیه
    angle: 48, // Degrees from vertical. 0 = straight down, 45–50 = diagonal.
    // زاویه سقوط نسبت به محور عمودی. ۰ یعنی سقوط عمودی، ۴۵ تا ۵۰ یعنی خط مورب
  },

  // ---- Jumps, in order — پرش‌ها به ترتیب اجرا ----
  // letter: target index -> N=0, E=1, T=2, ı=3, F=4, Y=5.
  // letter: شماره حرف مقصد؛ اندیس هر حرف در آرایه
  // height: apex height above the highest landing point in em.
  // height: ارتفاع اوج پرش برحسب em
  // duration: jump time in seconds.
  // duration: مدت‌زمان پرش برحسب ثانیه
  jumps: [
    { letter: 1, height: 1.3, duration: 0.52 }, // E — پرش روی E
    { letter: 0, height: 0.9, duration: 0.46 }, // N — پرش روی N
    { letter: 2, height: 0.8, duration: 0.4 }, // T — پرش روی T
    { letter: 4, height: 0.6, duration: 0.36 }, // F — پرش روی F
    { letter: 3, height: 0.45, duration: 0.55 }, // ı — پرش نهایی روی ı
  ],

  // ---- Landing point — نقطه فرود ----
  landing: {
    gap: 0.01, // Space between the dot and capital letters in em.
    // فاصله نقطه از بالای حروف بزرگ
    dotGap: 0.1, // Space between the dot and the dotless i stem in em.
    // فاصله نقطه از ساقه حرف ı
    centerOnInk: true, // Center on the visible glyph shape, not its box.
    // تنظیم مرکز نقطه بر اساس شکل واقعی حرف
    // Manual fine tuning per letter, in order: N E T ı F Y.
    // تنظیم دستی موقعیت برای هر حرف به ترتیب N، E، T، ı، F، Y
    // Positive = right / down, negative = left / up.
    // مقدار مثبت یعنی راست یا پایین؛ منفی یعنی چپ یا بالا
    offsetX: [0, 0, 0, 0, 0, 0], // Horizontal adjustment for each letter.
    // اصلاح موقعیت افقی نقطه برای هر حرف
    offsetY: [0, 0, 0, 0, 0, 0], // Vertical adjustment for each letter.
    // اصلاح موقعیت عمودی نقطه برای هر حرف
  },

  // ---- Motion feel — حس حرکت، فشردگی و کشیدگی نقطه ----
  motion: {
    anticipation: 0.04, // Short pause in the squashed pose before a jump.
    // مکث کوتاه در حالت فشرده پیش از پرش
    riseRatio: 0.45, // Share of jump time spent rising.
    // سهم زمانی حرکت صعودی از کل پرش
    riseEase: "power3.out", // Easing used while rising.
    // منحنی سرعت هنگام بالا رفتن
    fallEase: "power3.in", // Easing used while falling.
    // منحنی سرعت هنگام پایین‌آمدن
    stretchX: 0.88, // Horizontal scale while rising.
    // مقیاس افقی نقطه هنگام صعود
    stretchY: 1.18, // Vertical scale while rising.
    // مقیاس عمودی نقطه هنگام صعود
    fallScaleX: 0.94, // Horizontal scale while falling.
    // مقیاس افقی نقطه هنگام سقوط
    fallScaleY: 1.1, // Vertical scale while falling.
    // مقیاس عمودی نقطه هنگام سقوط
    landSquashX: 1.2, // Horizontal squash on landing.
    // پهن‌شدن نقطه هنگام فرود
    landSquashY: 0.78, // Vertical squash on landing.
    // کوتاه‌شدن نقطه هنگام فرود
    landDuration: 0.06, // Duration of the landing squash.
    // مدت‌زمان فشردگی هنگام فرود
    recoverDuration: 0.4, // Springy recovery after the final landing.
    // مدت‌زمان بازگشت فنری پس از فرود نهایی
    elasticity: 0.4, // Controls the springiness of the recovery.
    // میزان حالت فنری در بازگشت
  },

  // ---- Letter reaction — واکنش حروف به فرود نقطه ----
  letterReaction: {
    enabled: true, // Enable letter reactions.
    // فعال‌سازی واکنش حروف
    push: 0.05, // How far the letter is pressed down in em.
    // میزان فشرده‌شدن حرف به سمت پایین
    squashY: 0.94, // Vertical scale of the squashed letter.
    // مقیاس عمودی حرف هنگام فشردگی
    recover: 0.55, // Springy recovery time of the letter.
    // مدت‌زمان بازگشت فنری حرف
  },

  // ---- Motion trail — رد حرکتی نقطه ----
  trail: {
    enabled: true, // Enable the motion trail.
    // فعال‌سازی رد حرکتی
    count: 4, // Number of ghost dots.
    // تعداد نقاط شبح‌مانند
    lagMs: 28, // Time gap between ghost dots in milliseconds.
    // فاصله زمانی بین نقاط شبح برحسب میلی‌ثانیه
    opacity: 0.3, // Opacity of the nearest ghost.
    // میزان شفافیت نزدیک‌ترین نقطه شبح
  },

  // ---- Final glow — درخشش نهایی ----
  glow: {
    enabled: true, // Enable the final glow.
    // فعال‌سازی درخشش پایانی
    size: 0.25, // Glow size in em.
    // اندازه درخشش برحسب em
    duration: 0.6, // Duration of the glow effect.
    // مدت‌زمان افکت درخشش
  },

  // ---- Behavior — رفتار کلی انیمیشن ----
  respectReducedMotion: true, // Show only the final state if reduced motion is preferred.
  // نمایش حالت نهایی بدون انیمیشن برای کاربران حساس به حرکت
  rebuildOnResize: true, // Recalculate the animation on resize and rotation.
  // محاسبه مجدد انیمیشن هنگام تغییر اندازه یا چرخش صفحه
};

/* ========================================================================== */

export type NetifyConfig = typeof DEFAULTS;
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

const LETTERS = ["N", "E", "T", "ı", "F", "Y"] as const;
const I_INDEX = 3;
const Y_INDEX = 5;

// The font size here is only a placeholder used before JavaScript runs.
// The real size is computed by the "fit" settings.
const DEFAULT_CLASS =
  "font-heading font-bold text-white/90 leading-none text-[15.5vw]";

type Snap = {
  t: number;
  x: number;
  y: number;
  sx: number;
  sy: number;
  o: number;
};

export default function AnimatedNetify({
  config,
  className = DEFAULT_CLASS,
}: {
  config?: DeepPartial<NetifyConfig>;
  className?: string;
}) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const dotRef = useRef<HTMLSpanElement>(null);
  const ghostsRef = useRef<(HTMLSpanElement | null)[]>([]);

  const configKey = JSON.stringify(config ?? {});
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const cfg = useMemo(() => merge(DEFAULTS, config), [configKey]);
  const ghostCount = cfg.trail.enabled ? cfg.trail.count : 0;

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const dot = dotRef.current;
    if (!wrapper || !dot) return;

    const letters = lettersRef.current.filter(Boolean) as HTMLSpanElement[];
    const ghosts = ghostsRef.current
      .slice(0, ghostCount)
      .filter(Boolean) as HTMLSpanElement[];
    if (letters.length !== LETTERS.length) return;

    let ctx: gsap.Context | undefined;
    let ro: ResizeObserver | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;
    let finished = false;
    let lastW = 0;
    let lastFS = 0;
    let lastAvail = 0;
    let lastVH = 0;

    gsap.ticker.fps(0);
    gsap.ticker.lagSmoothing(0);

    const hideGhosts = () => {
      if (ghosts.length) gsap.set(ghosts, { autoAlpha: 0 });
    };

    /* Width available for the word. */
    const getAvailable = () => {
      if (cfg.fit.container === "parent" && wrapper.parentElement) {
        const p = wrapper.parentElement;
        const ps = getComputedStyle(p);
        return (
          p.clientWidth -
          parseFloat(ps.paddingLeft || "0") -
          parseFloat(ps.paddingRight || "0")
        );
      }
      return document.documentElement.clientWidth;
    };

    /* 0 = fully landscape ... 1 = fully portrait (smooth blend in between). */
    const portraitFactor = () => {
      const r = cfg.responsive;
      const aspect = window.innerWidth / window.innerHeight;
      return clamp(
        (r.landscapeAspect - aspect) / (r.landscapeAspect - r.portraitAspect),
        0,
        1,
      );
    };

    /* Compute and apply the font size. */
    const applyFit = (pf: number) => {
      if (!cfg.fit.enabled) return;
      // Measure the word width in em using a reference font size.
      wrapper.style.fontSize = "100px";
      const emWidth = wrapper.getBoundingClientRect().width / 100;
      if (!emWidth) return;

      const avail = getAvailable();
      const fill = lerp(cfg.fit.fill, cfg.fit.fillPortrait, pf);
      const byWidth = (avail * fill) / emWidth;
      const byHeight = window.innerHeight * cfg.fit.maxHeightRatio;
      const px = clamp(
        Math.min(byWidth, byHeight),
        cfg.fit.minPx,
        cfg.fit.maxPx,
      );
      wrapper.style.fontSize = `${Math.floor(px * 100) / 100}px`;
    };

    const build = (instant: boolean) => {
      if (cancelled) return;
      ctx?.revert();
      finished = false;

      const pf = portraitFactor();
      const P = cfg.position;
      const S = cfg.safety;

      /* ---------- 1. Gap, font size, horizontal safety ---------- */
      wrapper.style.columnGap = `${lerp(cfg.letterGap, cfg.letterGapPortrait, pf)}em`;
      wrapper.style.top = "0px";
      applyFit(pf);

      if (S.keepInViewX) {
        const vw = document.documentElement.clientWidth;
        const maxW = vw - S.sideMarginPx * 2;
        const w = wrapper.getBoundingClientRect().width;
        if (w > maxW && w > 0 && maxW > 0) {
          const current = parseFloat(getComputedStyle(wrapper).fontSize);
          wrapper.style.fontSize = `${Math.floor(((current * maxW) / w) * 100) / 100}px`;
        }
      }

      /* ---------- 2. Measure glyphs (canvas) ---------- */
      const m = cfg.motion;
      const fs = parseFloat(getComputedStyle(wrapper).fontSize);
      const dotPx = dot.offsetWidth;

      const c2d = document.createElement("canvas").getContext("2d");
      const lcs = getComputedStyle(letters[0]);
      if (c2d) {
        c2d.font = `${lcs.fontStyle} ${lcs.fontWeight} ${lcs.fontSize} ${lcs.fontFamily}`;
        c2d.textAlign = "left";
        c2d.textBaseline = "alphabetic";
      }
      const metrics = LETTERS.map((ch) => {
        const mm = c2d?.measureText(ch);
        return {
          left: mm?.actualBoundingBoxLeft ?? 0,
          right: mm?.actualBoundingBoxRight ?? mm?.width ?? fs * 0.6,
          ascent: mm?.actualBoundingBoxAscent ?? fs * 0.7,
          fontAscent: mm?.fontBoundingBoxAscent ?? fs * 0.8,
          fontDescent: mm?.fontBoundingBoxDescent ?? fs * 0.2,
          hasInk: !!mm && mm.actualBoundingBoxRight !== undefined,
        };
      });

      // Baseline of a letter, relative to the wrapper (offset values ignore transforms).
      const baselineOf = (i: number) => {
        const el = letters[i];
        const mt = metrics[i];
        return (
          el.offsetTop +
          (el.offsetHeight - (mt.fontAscent + mt.fontDescent)) / 2 +
          mt.fontAscent
        );
      };

      // Landing position (top-left corner of the dot) for a letter.
      const getPos = (i: number) => {
        const el = letters[i];
        const mt = metrics[i]; 

        const centerX =
          cfg.landing.centerOnInk && mt.hasInk
            ? el.offsetLeft + (mt.right - mt.left) / 2
            : el.offsetLeft + el.offsetWidth / 2;

        const glyphTop = baselineOf(i) - mt.ascent;
        const gap = (i === I_INDEX ? cfg.landing.dotGap : cfg.landing.gap) * fs;

        return {
          x: centerX - dotPx / 2 + (cfg.landing.offsetX[i] ?? 0) * fs,
          y: glyphTop - gap - dotPx + (cfg.landing.offsetY[i] ?? 0) * fs,
        };
      };

      /* ---------- 3. Vertical placement ---------- */
      const manualLift =
        lerp(P.liftEm, P.liftEmPortrait, pf) * fs +
        (lerp(P.liftVh, P.liftVhPortrait, pf) / 100) * window.innerHeight;
      wrapper.style.top = `${-manualLift}px`;

      let autoLift = 0;
      if (S.keepInViewBottom) {
        const rect = wrapper.getBoundingClientRect();
        const docTop = rect.top + window.scrollY;
        // Only act when the wordmark starts inside the first screen.
        if (docTop < window.innerHeight) {
          const baselineDoc = docTop + baselineOf(0);
          const limit =
            window.innerHeight - (S.bottomMarginEm * fs + S.bottomMarginPx);
          autoLift = Math.max(0, baselineDoc - limit);
        }
      }
      wrapper.style.top = `${-(manualLift + autoLift)}px`;

      // Highest allowed dot position (relative to the wrapper) so it stays on the page.
      const finalDocTop = wrapper.getBoundingClientRect().top + window.scrollY;
      const minY = S.keepInViewTop ? S.topMarginPx - finalDocTop : -Infinity;

      /* ---------- 4. Responsive jump scales ---------- */
      const jumpScale = lerp(1, cfg.responsive.portraitJumpScale, pf);
      const dropScale = lerp(1, cfg.responsive.portraitDropScale, pf);
      const durScale = (s: number) =>
        cfg.responsive.scaleDuration ? Math.sqrt(s) : 1;

      lastW = wrapper.offsetWidth;
      lastFS = fs;
      lastAvail = getAvailable();
      lastVH = window.innerHeight;

      ctx = gsap.context(() => {
        const Y = getPos(Y_INDEX);
        const startY = Math.max(Y.y - cfg.drop.height * dropScale * fs, minY);
        const dropDy = Y.y - startY;
        const dropAngleRad = (cfg.drop.angle * Math.PI) / 180;
        const startX = Y.x + dropDy * Math.tan(dropAngleRad);

        /* ---------- Initial state ---------- */
        gsap.set(letters, {
          autoAlpha: 0,
          y: cfg.reveal.offset * fs,
          scaleY: 1,
          transformOrigin: "50% 100%",
          force3D: true,
        });

        const movers = [dot, ...ghosts];
        gsap.set(movers, {
          x: startX,
          y: startY,
          autoAlpha: 0,
          scaleX: 1,
          scaleY: 1,
          transformOrigin: "50% 100%",
          force3D: true,
        });
        if (cfg.glow.enabled) {
          gsap.set(dot, { boxShadow: `0 0 0em 0em ${cfg.dotColor}` });
        }

        const tl = gsap.timeline({
          defaults: { overwrite: false, force3D: true, lazy: false },
        });
        tl.timeScale(cfg.speed);

        /* ---------- Helpers ---------- */
        const squash = (at: number) => {
          tl.to(
            dot,
            {
              scaleX: m.landSquashX,
              scaleY: m.landSquashY,
              duration: m.landDuration,
              ease: "power2.out",
            },
            at,
          );
        };

        const reaction = (idx: number, at: number, k = 1) => {
          if (!cfg.letterReaction.enabled) return;
          const el = letters[idx];
          tl.to(
            el,
            {
              y: cfg.letterReaction.push * fs * k,
              scaleY: 1 - (1 - cfg.letterReaction.squashY) * k,
              duration: m.landDuration,
              ease: "power2.out",
            },
            at,
          );
          tl.to(
            el,
            {
              y: 0,
              scaleY: 1,
              duration: cfg.letterReaction.recover,
              ease: "elastic.out(1, 0.35)",
            },
            at + m.landDuration,
          );
        };

        /* ---------- 1. Reveal letters ---------- */
        let t = cfg.startDelay;
        tl.to(
          letters,
          {
            autoAlpha: 1,
            y: 0,
            duration: cfg.reveal.duration,
            stagger: cfg.reveal.stagger,
            ease: "power3.out",
          },
          t,
        );
        t += cfg.reveal.duration + cfg.reveal.stagger * (letters.length - 1);

        /* ---------- 2. Dot appears and drops onto Y ---------- */
        const dropDur = cfg.drop.duration * durScale(dropScale);
        tl.to(dot, { autoAlpha: 1, duration: 0.1 }, t);
        tl.to(
          dot,
          {
            x: Y.x,
            y: Y.y,
            scaleX: m.fallScaleX,
            scaleY: m.fallScaleY,
            duration: dropDur,
            ease: m.fallEase,
          },
          t,
        );
        t += dropDur;
        squash(t);
        reaction(Y_INDEX, t, 1.2);
        t += m.landDuration + m.anticipation;

        /* ---------- 3. Jumps ---------- */
        let cur = Y;
        cfg.jumps.forEach((j, n) => {
          const to = getPos(j.letter);
          const duration = j.duration * durScale(jumpScale);
          const up = duration * m.riseRatio;
          const down = duration - up;
          const apex = Math.max(
            Math.min(cur.y, to.y) - j.height * jumpScale * fs,
            minY,
          );
          const launch = t;
          const land = launch + duration;
          const isLast = n === cfg.jumps.length - 1;

          // Horizontal movement (linear)
          tl.to(dot, { x: to.x, duration, ease: "none" }, launch);

          // Rise with stretch
          tl.to(
            dot,
            {
              y: apex,
              scaleX: m.stretchX,
              scaleY: m.stretchY,
              duration: up,
              ease: m.riseEase,
            },
            launch,
          );

          // Fall
          tl.to(
            dot,
            {
              y: to.y,
              scaleX: m.fallScaleX,
              scaleY: m.fallScaleY,
              duration: down,
              ease: m.fallEase,
            },
            launch + up,
          );

          // Landing
          squash(land);
          reaction(j.letter, land, j.letter === I_INDEX ? 0.5 : 1);

          if (isLast) {
            // Springy recovery of the final landing
            tl.to(
              dot,
              {
                scaleX: 1,
                scaleY: 1,
                duration: m.recoverDuration,
                ease: `elastic.out(1, ${m.elasticity})`,
              },
              land + m.landDuration,
            );

            // Final glow
            if (cfg.glow.enabled) {
              const g = cfg.glow;
              tl.to(
                dot,
                {
                  boxShadow: `0 0 ${g.size}em ${g.size * 0.3}em ${cfg.dotColor}`,
                  duration: g.duration / 2,
                  ease: "sine.out",
                },
                land + m.landDuration,
              );
              tl.to(
                dot,
                {
                  boxShadow: `0 0 0em 0em ${cfg.dotColor}`,
                  duration: g.duration / 2,
                  ease: "sine.inOut",
                },
                land + m.landDuration + g.duration / 2,
              );
            }
          }

          cur = to;
          t = land + m.landDuration + m.anticipation;
        });

        /* ---------- Motion trail (controlled ghost dots) ---------- */
        tl.eventCallback("onComplete", () => {
          finished = true;
          hideGhosts();
        });

        if (ghosts.length && !instant) {
          const hist: Snap[] = [];
          const maxLag = cfg.trail.lagMs * ghosts.length;
          const getX = gsap.quickGetter(dot, "x") as () => number;
          const getY = gsap.quickGetter(dot, "y") as () => number;
          const getSX = gsap.quickGetter(dot, "scaleX") as () => number;
          const getSY = gsap.quickGetter(dot, "scaleY") as () => number;
          const getO = gsap.quickGetter(dot, "opacity") as () => number;
          const ghostSet = ghosts.map((g) => ({
            x: gsap.quickSetter(g, "x", "px"),
            y: gsap.quickSetter(g, "y", "px"),
            sx: gsap.quickSetter(g, "scaleX"),
            sy: gsap.quickSetter(g, "scaleY"),
            a: gsap.quickSetter(g, "autoAlpha"),
          }));

          tl.eventCallback("onUpdate", () => {
            const now = performance.now();
            hist.push({
              t: now,
              x: getX(),
              y: getY(),
              sx: getSX(),
              sy: getSY(),
              o: getO(),
            });
            while (hist.length > 2 && now - hist[1].t > maxLag) hist.shift();

            ghostSet.forEach((set, k) => {
              const target = now - cfg.trail.lagMs * (k + 1);
              let s = hist[0];
              for (const h of hist) {
                if (h.t <= target) s = h;
                else break;
              }
              set.x(s.x);
              set.y(s.y);
              set.sx(s.sx);
              set.sy(s.sy);
              set.a(s.o * cfg.trail.opacity * (1 - k / ghosts.length));
            });
          });
        }

        /* ---------- Instant mode (resize after finish / reduced motion) ---------- */
        if (instant) {
          tl.progress(1);
          finished = true;
          hideGhosts();
        }
      }, wrapper);
    };

    const reduce =
      cfg.respectReducedMotion &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* Rebuild only when something really changed, so the mobile address bar
       showing or hiding does not restart the animation. */
    const check = () => {
      if (cancelled) return;
      const w = wrapper.offsetWidth;
      const f = parseFloat(getComputedStyle(wrapper).fontSize);
      const av = getAvailable();
      const vh = window.innerHeight;
      if (
        Math.abs(w - lastW) < 0.5 &&
        Math.abs(f - lastFS) < 0.1 &&
        Math.abs(av - lastAvail) < 1 &&
        Math.abs(vh - lastVH) < 150
      ) {
        return;
      }
      build(finished || reduce);
    };

    const schedule = () => {
      clearTimeout(timer);
      timer = setTimeout(check, 150);
    };

    // Wait for fonts, then measure.
    document.fonts.ready.then(() => {
      if (cancelled) return;
      requestAnimationFrame(() => {
        if (cancelled) return;
        build(reduce);

        if (cfg.rebuildOnResize) {
          ro = new ResizeObserver(schedule);
          ro.observe(wrapper);
          window.addEventListener("resize", schedule);
        }
      });
    });

    return () => {
      cancelled = true;
      clearTimeout(timer);
      ro?.disconnect();
      window.removeEventListener("resize", schedule);
      ctx?.revert();
      gsap.ticker.lagSmoothing(500, 33);
      wrapper.style.fontSize = "";
      wrapper.style.top = "";
      wrapper.style.columnGap = `${cfg.letterGap}em`;
    };
  }, [cfg, ghostCount]);

  return (
    <span
      ref={wrapperRef}
      aria-label="NETiFY"
      style={{ columnGap: `${cfg.letterGap}em` }}
      className={`
        relative inline-flex whitespace-nowrap ${className}
      `}
    >
      {LETTERS.map((letter, index) => (
        <span
          key={`${letter}-${index}`}
          ref={(el) => {
            lettersRef.current[index] = el;
          }}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="
            inline-block
            will-change-transform
          "
        >
          {letter}
        </span>
      ))}

      {/* Ghost dots for the motion trail (rendered before the main dot so it stays on top) */}
      {Array.from({ length: ghostCount }).map((_, i) => (
        <span
          key={`ghost-${i}`}
          ref={(el) => {
            ghostsRef.current[i] = el;
          }}
          aria-hidden="true"
          style={{
            width: `${cfg.dotSize}em`,
            height: `${cfg.dotSize}em`,
            background: cfg.dotColor,
            opacity: 0,
          }}
          className="
            rounded-full
            pointer-events-none
            absolute left-0 top-0 will-change-transform
          "
        />
      ))}

      {/* Main dot */}
      <span
        ref={dotRef}
        aria-hidden="true"
        style={{
          width: `${cfg.dotSize}em`,
          height: `${cfg.dotSize}em`,
          background: cfg.dotColor,
          opacity: 0,
        }}
        className="
          rounded-full
          pointer-events-none
          absolute left-0 top-0 will-change-transform
        "
      />
    </span>
  );
}
