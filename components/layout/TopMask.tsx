"use client";

import { useEffect, useRef, type ReactNode } from "react";

const GRADIENT =
  "linear-gradient(to bottom, transparent calc(var(--cut) + var(--offset)), #000 calc(var(--cut) + var(--offset) + var(--fade)))";

export default function TopMask({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      // موقعیت بالای ویوپورت نسبت به بالای این wrapper
      el.style.setProperty("--cut", `${-el.getBoundingClientRect().top}px`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ WebkitMaskImage: GRADIENT, maskImage: GRADIENT }}
      className={`[--cut:0px] [--fade:24px] [--offset:80px] md:[--offset:96px] wide:[--offset:128px] ${className}`}
    >
      {children}
    </div>
  );
}
