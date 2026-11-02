"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ثبت افزونهٔ اسکرول (فقط یک بار لازم است)
gsap.registerPlugin(ScrollTrigger);

// رنگ حرف‌ها بعد از روشن شدن
const WHITE_LIT = "rgba(255, 255, 255, 0.95)";
const GOLD_LIT = "#FFC300";

// نوع هر تکه از متن
type Segment = {
  text: string; // متن این تکه
  highlight?: boolean; // اگر درست باشد، رنگ این تکه زرد است
};

type Props = {
  id: string; // شناسهٔ عنوان
  segments: Segment[]; // تکه‌های متن
  endTrigger?: string; // انتخابگر بخشی که ختم انیمیشن با آن سنجیده می‌شود
  start?: string; // لحظهٔ شروع روشن شدن حرف‌ها
  end?: string; // لحظهٔ پایان روشن شدن حرف‌ها
  className?: string; // کلاس‌های اضافه برای اندازه و فاصله
};

export default function ScrollRevealHeading({
  id,
  segments,
  endTrigger,
  start = "top bottom", // وقتی بالای بخش به پایین صفحه برسد
  end = "top top", // وقتی بالای بخش به بالای صفحه برسد
  className = "",
}: Props) {
  // دسترسی به خود عنوان
  const headingRef = useRef<HTMLHeadingElement>(null);

  // متن کامل برای خواننده‌های صفحه و موتورهای جستجو
  const fullText = segments.map((s) => s.text).join("");

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    // همهٔ حرف‌ها را پیدا کن
    const letters = heading.querySelectorAll<HTMLSpanElement>("[data-letter]");

    // اگر کاربر حرکت کم می‌خواهد، همه را یکجا روشن کن و برگرد
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      letters.forEach((el) => {
        el.style.color = el.dataset.lit ?? WHITE_LIT;
      });
      return;
    }

    // بخشی که پایان انیمیشن با آن سنجیده می‌شود؛ اگر نبود، خود عنوان
    const endEl = endTrigger ? document.querySelector(endTrigger) : heading;
    if (!endEl) return;

    // محدود کردن انیمیشن به این کامپوننت تا هنگام خروج پاک شود
    const ctx = gsap.context(() => {
      // خط زمانی که به اسکرول وصل است
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heading, // شروع نسبت به خود عنوان
          endTrigger: endEl, // پایان نسبت به بخش درباره ما
          start, // پیش‌فرض: "top bottom"
          end, // پیش‌فرض: "top top"
          scrub: true,
        },
      });

      // هر حرف در لحظهٔ خودش مستقیم روشن می‌شود (بدون محو شدن)
      // عدد یک اضافه شده تا حرف اول درست با شروع اسکرول روشن نشود
      letters.forEach((el, i) => {
        tl.set(el, { color: el.dataset.lit }, i + 1);
      });

      // یک بازهٔ خالی در آخر تا حرف آخر کمی قبل از پایان روشن شود
      tl.to({}, { duration: 1 });
    }, heading);

    // پاک‌سازی هنگام خروج کامپوننت
    return () => ctx.revert();
  }, [endTrigger, start, end]);

  return (
    <h2
      ref={headingRef}
      id={id}
      aria-label={fullText}
      className={`
        text-white/30
        ${className}
      `}
    >
      {segments.map((seg, s) =>
        // شکستن هر تکه به حرف‌های جدا
        Array.from(seg.text).map((ch, i) => (
          <span
            key={`${s}-${i}`}
            data-letter
            data-lit={seg.highlight ? GOLD_LIT : WHITE_LIT}
            aria-hidden="true"
            className={`
              ${seg.highlight ? "text-[#FFC300]/40" : ""}
            `}
          >
            {ch}
          </span>
        )),
      )}
    </h2>
  );
}
