"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

//تنظیمات
const BASE_COLOR = "#0F0B0A";
const SPEED = 7; //سرعت حرکت لکه‌ها، هرچه عدد بزرگتر باشد، حرکت بیشتر می‌شود
const INTENSITY = 1; //شدت روشنی هر لکه

type Blob = {
  color: string; // رنگ لکه
  left: number; // مرکز لکه از چپ (بر اساس فیصدی صفحه)
  top: number; // مرکز لکه از بالا (بر اساس فیصدی صفحه)
  size: number; // عرض یا همان قطر لکه
  opacity: [number, number]; // کمترین و بیشترین روشنی
  scale: [number, number]; // کمترین و بیشترین اندازه
  drift: [number, number]; // جابه‌جایی افقی و عمودی (بر اساس فیصدی اندازهٔ خود لکه)
  moveTime: number; // زمان یک رفت (ثانیه)
  scaleTime: number; // زمان کوچک و بزرگ شدن (ثانیه)
  fadeTime: number; // زمان محو و روشن شدن (ثانیه)
  startAt: number; // شروع از وسط چرخهٔ زمانی (ثانیه)، تا همه هماهنگ نباشند
};

const BLOBS: Blob[] = [
  // بنفش بزرگ، پایین چپ
  {
    color: "#6007B1",
    left: 12,
    top: 88,
    size: 70,
    opacity: [0.3, 0.5],
    scale: [0.9, 1.15],
    drift: [14, -10],
    moveTime: 34,
    scaleTime: 26,
    fadeTime: 22,
    startAt: 5,
  },
  // یاسی بزرگ، بالا راست
  {
    color: "#9D4EDD",
    left: 88,
    top: 10,
    size: 55,
    opacity: [0.22, 0.4],
    scale: [0.85, 1.2],
    drift: [-12, 14],
    moveTime: 30,
    scaleTime: 24,
    fadeTime: 28,
    startAt: 12,
  },
  // سرخابی کوچک، راست وسط
  {
    color: "#C40461",
    left: 72,
    top: 62,
    size: 26,
    opacity: [0.18, 0.38],
    scale: [0.85, 1.38],
    drift: [-16, -12],
    moveTime: 34,
    scaleTime: 24,
    fadeTime: 24,
    startAt: 8,
  },
  // نارنجی کم‌رنگ، وسط
  {
    color: "#FF8A00",
    left: 46,
    top: 46,
    size: 40,
    opacity: [0.05, 0.20],
    scale: [0.85, 1.15],
    drift: [18, 12],
    moveTime: 38,
    scaleTime: 30,
    fadeTime: 24,
    startAt: 15,
  },
  // سرخابی کوچک، بالا چپ
  {
    color: "#C40461",
    left: 18,
    top: 18,
    size: 24,
    opacity: [0.15, 0.34],
    scale: [0.8, 1.25],
    drift: [22, 20],
    moveTime: 24,
    scaleTime: 18,
    fadeTime: 20,
    startAt: 3,
  },
  // بنفش متوسط، پایین راست
  {
    color: "#6007B1",
    left: 90,
    top: 92,
    size: 44,
    opacity: [0.25, 0.42],
    scale: [0.9, 1.2],
    drift: [-16, -14],
    moveTime: 32,
    scaleTime: 22,
    fadeTime: 26,
    startAt: 10,
  },
];
// لبه‌های گرادیانت را محو می‌کند
function softGradient(color: string) {
  return `radial-gradient(closest-side,
    ${color}FF 0%,
    ${color}D9 15%,
    ${color}A6 30%,
    ${color}73 45%,
    ${color}40 60%,
    ${color}1F 75%,
    ${color}0A 90%,
    ${color}00 100%)`;
}
export default function AnimatedBackground() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // اگر کاربر انیمیشن را در سیستمش خاموش کرده، لکه‌ها ثابت می‌مانند
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const els = gsap.utils.toArray<HTMLElement>(".bg-blob");

      els.forEach((el, i) => {
        const b = BLOBS[i];
        const delay = -b.startAt;

        gsap.to(el, {
          xPercent: b.drift[0],
          duration: b.moveTime / SPEED,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay,
        });
        gsap.to(el, {
          yPercent: b.drift[1],
          duration: (b.moveTime * 0.8) / SPEED,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay,
        });

        gsap.fromTo(
          el,
          { scale: b.scale[0] },
          {
            scale: b.scale[1],
            duration: b.scaleTime / SPEED,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay,
          },
        );

        gsap.fromTo(
          el,
          { opacity: b.opacity[0] * INTENSITY },
          {
            opacity: b.opacity[1] * INTENSITY,
            duration: b.fadeTime / SPEED,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay,
          },
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      style={{ backgroundColor: BASE_COLOR }}
      className="
        overflow-hidden
        pointer-events-none
        fixed inset-0 -z-10
      "
    >
      {BLOBS.map((b, i) => (
        <div
          key={i}
          style={{
            left: `${b.left}%`,
            top: `${b.top}%`,
            width: `${b.size}vmax`,
            height: `${b.size}vmax`,
            marginLeft: `${-b.size / 2}vmax`,
            marginTop: `${-b.size / 2}vmax`,
            background: softGradient(b.color),
            opacity: b.opacity[0] * INTENSITY,
          }}
          className="
            bg-blob
            rounded-full
            absolute will-change-transform
          "
        />
      ))}
    </div>
  );
}
