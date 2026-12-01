"use client";
import { useLayoutEffect, useMemo, useRef } from "react";
import gsap from "gsap";

export const DEFAULTS = {
  // تنظیمات ظاهری
  letterGap: 0.3, // فاصله حروف در حالت افقی
  letterGapPortrait: 0.4, // فاصله حروف در حالت عمودی
  dotSize: 0.14, // قطر نقطه متناسب با اندازه فونت
  dotColor: "#FFCC00E6", // رنگ نقطه زرد

  // تنظیمات اتوماتیک فونت
  fit: {
    enabled: true, // فعال‌سازی تنظیم خودکار اندازه فونت
    container: "viewport", // مبنای محاسبه: عرض صفحه یا والد
    fill: 0.7, // درصد عرض صفحه در حالت افقی
    fillPortrait: 0.9, // درصد عرض صفحه در حالت عمودی
    minPx: 24, // حداقل اندازه فونت برحسب پیکسل
    maxPx: 1400, // حداکثر اندازه فونت برحسب پیکسل
    maxHeightRatio: 0.4, // محدودیت اندازه فونت بر اساس ارتفاع صفحه
  },
  //موقعیت عمودی
  position: {
    liftEm: 0, // جابه‌جایی عمودی در حالت افقی
    liftEmPortrait: 0, // جابه‌جایی عمودی در حالت عمودی
    liftVh: -2, // جابه‌جایی بر اساس درصد ارتفاع صفحه
    liftVhPortrait: 0, // جابه‌جایی بر اساس ارتفاع صفحه در حالت عمودی
  },

  // محدودیت‌های دیداری
  safety: {
    keepInViewX: true, // کوچک‌کردن فونت در صورت بیرون‌زدن کلمه از عرض صفحه
    sideMarginPx: 8, // حداقل فاصله از لبه‌های چپ و راست
    keepInViewBottom: true, // جلوگیری از خارج‌شدن کلمه از پایین صفحه
    bottomMarginEm: 0, // حداقل فاصله از پایین صفحه برحسب em
    bottomMarginPx: 0, // فاصله اضافی از پایین برحسب پیکسل
    keepInViewTop: true, // جلوگیری از خروج نقطه از بالای صفحه هنگام پرش
    topMarginPx: 12, // حداقل فاصله از بالا یا فضای لازم برای هدر
  },

  // رفتار حالت‌های افقی و عمودی
  responsive: {
    landscapeAspect: 1.2, // نسبت عرض به ارتفاع برای حالت کاملاً افقی
    portraitAspect: 0.8, // نسبت عرض به ارتفاع برای حالت کاملاً عمودی
    portraitJumpScale: 2, // ضریب افزایش ارتفاع پرش در حالت عمودی
    portraitDropScale: 1.5, // ضریب افزایش ارتفاع سقوط اولیه در حالت عمودی
    scaleDuration: true, // طولانی‌ترشدن زمان پرش‌های بلندتر
  },

  // زمان بندی
  speed: 1, //سرعت کلی انیمیشن
  startDelay: 0.15, // مکث قبل از شروع انیمیشن

  // نحوهٔ نمایش حروف
  reveal: {
    duration: 0.65, // مدت‌زمان نمایش هر حرف
    stagger: 0.099, // فاصله زمانی شروع انیمیشن حروف
    offset: 0.12, // فاصله عمودی اولیه حروف پیش از ظاهرشدن
  },

  // تنظیمات سقوط نقطه روی حرف وای
  drop: {
    height: 20, // ارتفاع سقوط نقطه
    duration: 0.45, // مدت‌زمان سقوط اولیه
    angle: 45, // زاویه سقوط
  },

  // پرش‌ها
  jumps: [
    { letter: 1, height: 1.3, duration: 0.52 }, //E
    { letter: 0, height: 0.9, duration: 0.46 }, // N
    { letter: 2, height: 0.8, duration: 0.4 }, // T
    { letter: 4, height: 0.6, duration: 0.36 }, // F
    { letter: 3, height: 0.49, duration: 0.55 }, // i
  ],

  // تنظیمات فرود‌ها
  landing: {
    gap: 0.0, // فاصله نقطه از بالای حروف بزرگ
    dotGap: 0.1, // ارتفاع نقطهٔ آی از پایه‌اش
    centerOnInk: true, //تنظیم نقطه نظر به شکل حروف

    // تنظیم دستی موقعیت نقطه
    offsetX: [0, 0, 0, 0, 0, 0], // افقی
    offsetY: [0, 0, 0, 0, 0, 0], //عمودی
  },

  // انیمیشن نقطه
  motion: {
    anticipation: 0.04, // توقف (مکث) پیش از پریدن اولیه
    riseRatio: 0.45, // سهم زمانی حرکت صعودی از کل پرش
    riseEase: "power3.out", // منحنی سرعت هنگام بالا رفتن
    fallEase: "power3.in", // منحنی سرعت هنگام پایین‌آمدن
    stretchX: 0.88, // مقیاس افقی نقطه هنگام صعود
    stretchY: 1.18, // مقیاس عمودی نقطه هنگام صعود
    fallScaleX: 0.94, // مقیاس افقی نقطه هنگام سقوط
    fallScaleY: 1.1, // مقیاس عمودی نقطه هنگام سقوط
    landSquashX: 1.2, // پهن‌شدن نقطه هنگام فرود
    landSquashY: 0.78, // کوتاه‌شدن نقطه هنگام فرود
    landDuration: 0.06, // مدت‌زمان فشردگی هنگام فرود
    recoverDuration: 0.4, // مدت‌زمان بازگشت جمپینگ پس از فرود نهایی
    elasticity: 0.4, // میزان حالت جمپینگ در بازگشت
  },

  // عکس‌العمل حروف به فرود نقطه
  letterReaction: {
    enabled: true, //فعال سازی
    push: 0.05, // میزان فشرده‌شدن حرف به سمت پایین
    squashY: 0.94, // مقیاس عمودی حرف هنگام فشردگی
    recover: 0.55, // مدت‌زمان بازگشت فنری حرف
  },

  // دنبالهٔ حرکتی نقطه
  trail: {
    enabled: true, // فعال سازی
    count: 4, // تعداد نقاط شبح‌مانند
    lagMs: 28, // فاصله زمانی بین نقاط شبح برحسب میلی‌ثانیه
    opacity: 0.3, // میزان شفافیت نزدیک‌ترین نقطه شبح
  },

  // درخشش نهایی
  glow: {
    enabled: true, // فعال سازی
    size: 0.2, // اندازه درخشش
    duration: 0.6, // مدت‌زمان درخشش
  },

  //رفتار‌های کلی انیمیشن
  respectReducedMotion: true, // نمایش حالت نهایی بدون انیمیشن برای کاربران حساس به حرکت
  rebuildOnResize: true, // محاسبه مجدد انیمیشن هنگام تغییر اندازه یا چرخش صفحه
};

export type CodifyConfig = typeof DEFAULTS;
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

const LETTERS = ["C", "O", "D", "ı", "F", "Y"] as const;
const I_INDEX = 3;
const Y_INDEX = 5;

//محاسبهٔ اندازهٔ واقعی فونت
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

export default function AnimatedCodify({
  config,
  className = DEFAULT_CLASS,
  onComplete,
  onTypingComplete,
}: {
  config?: DeepPartial<CodifyConfig>;
  className?: string;
  onComplete?: () => void;
  onTypingComplete?: () => void;
}) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const dotRef = useRef<HTMLSpanElement>(null);
  const ghostsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const onCompleteRef = useRef(onComplete);
  const onTypingCompleteRef = useRef(onTypingComplete);
  useLayoutEffect(() => {
    onCompleteRef.current = onComplete;
    onTypingCompleteRef.current = onTypingComplete;
  });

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

    const portraitFactor = () => {
      const r = cfg.responsive;
      const aspect = window.innerWidth / window.innerHeight;
      return clamp(
        (r.landscapeAspect - aspect) / (r.landscapeAspect - r.portraitAspect),
        0,
        1,
      );
    };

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

      const m = cfg.motion;
      const fs = parseFloat(getComputedStyle(wrapper).fontSize);
      const dotPx = parseFloat(getComputedStyle(dot).width) || dot.offsetWidth;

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

      const baselineOf = (i: number) => {
        const el = letters[i];
        const mt = metrics[i];
        return (
          el.offsetTop +
          (el.offsetHeight - (mt.fontAscent + mt.fontDescent)) / 2 +
          mt.fontAscent
        );
      };

      const getPos = (i: number) => {
        const el = letters[i];
        const mt = metrics[i];
        const wr = wrapper.getBoundingClientRect();

        // مستقیم از روی پایهٔ واقعی حرف آی موقعیت گیری می‌کند
        if (i === I_INDEX) {
          const bar = (el.firstElementChild as HTMLElement) ?? el;
          const br = bar.getBoundingClientRect();
          return {
            x:
              br.left -
              wr.left +
              br.width / 2 -
              dotPx / 2 +
              (cfg.landing.offsetX[i] ?? 0) * fs,
            y:
              br.top -
              wr.top -
              cfg.landing.dotGap * fs -
              dotPx +
              (cfg.landing.offsetY[i] ?? 0) * fs,
          };
        }

        // بقیهٔ حروف
        const left = el.getBoundingClientRect().left - wr.left;
        const centerX =
          cfg.landing.centerOnInk && mt.hasInk
            ? left + (mt.right - mt.left) / 2
            : left + el.offsetWidth / 2;

        const glyphTop = baselineOf(i) - mt.ascent;
        const gap = cfg.landing.gap * fs;

        return {
          x: centerX - dotPx / 2 + (cfg.landing.offsetX[i] ?? 0) * fs,
          y: glyphTop - gap - dotPx + (cfg.landing.offsetY[i] ?? 0) * fs,
        };
      };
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

      const finalDocTop = wrapper.getBoundingClientRect().top + window.scrollY;
      const minY = S.keepInViewTop ? S.topMarginPx - finalDocTop : -Infinity;

      const jumpScale = lerp(1, cfg.responsive.portraitJumpScale, pf);
      const dropScale = lerp(1, cfg.responsive.portraitDropScale, pf);
      const durScale = (s: number) =>
        cfg.responsive.scaleDuration ? Math.sqrt(s) : 1;

      lastW = wrapper.offsetWidth;
      lastFS = fs;
      lastAvail = getAvailable();
      lastVH = window.innerHeight;

      const positions = LETTERS.map((_, i) => getPos(i));
      ctx = gsap.context(() => {
        const Y = positions[Y_INDEX];
        const startY = Math.max(Y.y - cfg.drop.height * dropScale * fs, minY);
        const dropDy = Y.y - startY;
        const dropAngleRad = (cfg.drop.angle * Math.PI) / 180;
        const startX = Y.x + dropDy * Math.tan(dropAngleRad);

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

        //ساختن تایم لاین
        const tl = gsap.timeline({
          defaults: { overwrite: false, force3D: true, lazy: false },
        });
        tl.timeScale(cfg.speed);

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

        //نشانگر زمان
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
        // پایان تایپ کلمه
        tl.call(() => onTypingCompleteRef.current?.(), [], t);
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

        let cur = Y;
        cfg.jumps.forEach((j, n) => {
          const to = positions[j.letter];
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

          tl.to(dot, { x: to.x, duration, ease: "none" }, launch);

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

          squash(land);
          reaction(j.letter, land, j.letter === I_INDEX ? 0.5 : 1);

          if (isLast) {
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

        tl.eventCallback("onComplete", () => {
          finished = true;
          hideGhosts();
          onCompleteRef.current?.();
        });

        if (ghosts.length && !instant) {
          const hist: Snap[] = [];
          const maxLag = cfg.trail.lagMs * ghosts.length;
          const getX = () => Number(gsap.getProperty(dot, "x"));
          const getY = () => Number(gsap.getProperty(dot, "y"));
          const getSX = () => Number(gsap.getProperty(dot, "scaleX"));
          const getSY = () => Number(gsap.getProperty(dot, "scaleY"));
          const getO = () => Number(gsap.getProperty(dot, "opacity"));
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

        if (instant) {
          tl.progress(1);
          finished = true;
          hideGhosts();
          onCompleteRef.current?.();
        }
      }, wrapper);
    };

    const reduce =
      cfg.respectReducedMotion &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
      aria-label="CODiFY"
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
          {index === I_INDEX ? (
            <span
              className="
                inline-block
                h-[0.49em] w-[0.16em]
                bg-current
                rounded-[0.08em]
              "
            />
          ) : (
            letter
          )}
        </span>
      ))}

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
