"use client";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import gsap from "gsap";

/*بخش اول: تنظیمات صفحهٔ اسپلش لودینگ */

const COLORS = {
  yellow: "#FFCC00",
  pink: "#C40461",
  purple: "#6007B1",
  lilac: "#9D4EDD",
  white: "#FFFFFF",
  orange: "#FF9100",
};

/** مسیر لوگو داخل پوشه‌ی public  →  public/netify-logo.png */
const LOGO_SRC = "/images/netify-logo.png";

/**
 * مرز علامت (شبیه M) و اسم، به درصد عرض تصویر.
 * عرض تصویر 4910px است؛ علامت تا px 1608 (≈32.7%) تمام می‌شود
 * و اسم از px 1773 (≈36.1%) شروع می‌شود. وسط این فاصله را شروع افشا گرفتیم.
 */
const REVEAL_START = 33.5;
/** لبه‌ی نرم افشا (درصد عرض تصویر)؛ هرچه بیشتر، حرکت نرم‌تر و محوتر */
const REVEAL_FEATHER = 3;

/** عرض لوگو (و نوار زیرش) */
const LOGO_WIDTH = "clamp(240px, 70vw, 640px)";

/** درصدی که نوار تا آمدن همه‌ی منابع روی آن منتظر می‌ماند */
const WAIT_AT = 90;

type Props = {
  /** وقتی انیمیشن خروج تمام شد صدا زده می‌شود — انیمیشن hero را اینجا شروع کن. */
  onComplete?: () => void;
  /** حداقل زمان نمایش (ثانیه) */
  minDuration?: number;
};

function LoadingPage({ onComplete, minDuration = 2.4 }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const onCompleteRef = useRef(onComplete);
  const [done, setDone] = useState(false);

  // اگر والد تابع inline بدهد، افکت اصلی دوباره اجرا نشود
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const img = imgRef.current;
    const tip = tipRef.current;
    const counter = counterRef.current;
    if (!root || !stage || !img || !tip || !counter) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const prog = { v: 0 };
    let minDone = false;
    let assetsDone = false;
    let exiting = false;
    let cancelled = false;

    /* یک متغیر برای نوار و یکی برای افشای اسم؛ بدون re-render ری‌اکت */
    const paint = () => {
      root.style.setProperty("--p", prog.v.toFixed(3));
      root.style.setProperty(
        "--x",
        (REVEAL_START + (prog.v / 100) * (100 - REVEAL_START)).toFixed(3),
      );
      counter.textContent = String(Math.round(prog.v));
    };
    paint();

    const ctx = gsap.context(() => {
      /* ورود: فقط یک محو شدن ساده، تا تمرکز روی افشای اسم بماند */
      gsap.from(stage, { autoAlpha: 0, duration: 0.5, ease: "power1.out" });

      /* درخشش خیلی ملایم سر نوار */
      if (!reduce) {
        gsap.to(tip, {
          scale: 1.25,
          duration: 0.9,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      }

      /* خروج */
      const exit = () => {
        if (exiting || cancelled) return;
        exiting = true;
        gsap
          .timeline({
            onComplete: () => {
              document.body.style.overflow = prevOverflow;
              setDone(true);
              onCompleteRef.current?.();
            },
          })
          .to(tip, {
            scale: 2.2,
            autoAlpha: 0,
            duration: 0.4,
            ease: "power2.out",
          })
          .to(
            stage,
            { autoAlpha: 0, y: -24, duration: 0.45, ease: "power2.in" },
            "-=0.15",
          )
          .to(
            root,
            { yPercent: -100, duration: 0.9, ease: "power4.inOut" },
            "-=0.1",
          );
      };

      /* پر شدن نهایی تا ۱۰۰ */
      const tryFinish = () => {
        if (cancelled || !minDone || !assetsDone) return;
        gsap.to(prog, {
          v: 100,
          duration: 0.7,
          ease: "power2.inOut",
          onUpdate: paint,
          onComplete: () => {
            gsap.delayedCall(0.3, exit);
          },
        });
      };

      /* پیشروی نرم تا WAIT_AT در حداقل زمان */
      gsap.to(prog, {
        v: WAIT_AT,
        duration: minDuration,
        ease: "power1.inOut",
        onUpdate: paint,
        onComplete: () => {
          minDone = true;
          tryFinish();
        },
      });

      /* منتظر فونت‌ها، بارگذاری کامل صفحه و decode شدن لوگو */
      Promise.all([
        document.fonts.ready,
        new Promise<void>((res) => {
          if (document.readyState === "complete") res();
          else window.addEventListener("load", () => res(), { once: true });
        }),
        img.decode ? img.decode().catch(() => undefined) : Promise.resolve(),
      ]).then(() => {
        assetsDone = true;
        tryFinish();
      });
    }, root);

    return () => {
      cancelled = true;
      ctx.revert();
      document.body.style.overflow = prevOverflow;
    };
  }, [minDuration]);

  if (done) return null;

  const rootVars = { "--p": 0, "--x": REVEAL_START } as CSSProperties;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading"
      style={{
        ...rootVars,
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
      <div
        ref={stageRef}
        style={{ width: LOGO_WIDTH }}
        className="flex flex-col items-stretch"
      >
        {/* لوگو: علامت ثابت، اسم با ماسک نرم از چپ به راست آشکار می‌شود */}
        <div
          style={{
            WebkitMaskImage: `linear-gradient(90deg, #000 calc(var(--x) * 1%), transparent calc(var(--x) * 1% + ${REVEAL_FEATHER}%))`,
            maskImage: `linear-gradient(90deg, #000 calc(var(--x) * 1%), transparent calc(var(--x) * 1% + ${REVEAL_FEATHER}%))`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgRef}
            src={LOGO_SRC}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="block h-auto w-full select-none"
          />
        </div>

        {/* نوار + درصد */}
        <div className="mt-10 flex items-center gap-5">
          <div className="relative h-[4px] flex-1 rounded-full bg-white/15">
            <div
              style={{
                width: "calc(var(--p) * 1%)",
                background: `linear-gradient(90deg, ${COLORS.purple}, ${COLORS.pink} 55%, ${COLORS.yellow})`,
              }}
              className="absolute left-0 top-0 h-full rounded-full"
            />
            {/* سر نوار: زرد درخشان */}
            <span
              ref={tipRef}
              style={{
                left: "calc(var(--p) * 1%)",
                opacity: "calc(min(var(--p), 3) / 3)",
                background: COLORS.yellow,
                boxShadow: `0 0 10px 3px ${COLORS.yellow}, 0 0 26px 8px ${COLORS.yellow}88`,
              }}
              className="
                absolute top-1/2 h-[8px] w-[8px]
                -translate-x-1/2 -translate-y-1/2 rounded-full
              "
            />
          </div>

          <div
            style={{ color: COLORS.yellow }}
            className="
              min-w-[3.6ch] text-right
              font-heading text-2xl font-semibold tabular-nums leading-none
            "
          >
            <span ref={counterRef}>0</span>%
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoadingPage;
