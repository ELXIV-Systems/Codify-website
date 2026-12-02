"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { getHeaderCutPx } from "./pageScroller";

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
      const line = getHeaderCutPx();
      if (line > 0) el.style.setProperty("--offset", `${line}px`);
      // فاصلهٔ بالای این لایه تا بالای ویوپورت؛ خط محو را روی لبهٔ پایین هدر نگه می‌دارد
      el.style.setProperty("--cut", `${-el.getBoundingClientRect().top}px`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.visualViewport?.addEventListener("resize", onScroll);
    window.visualViewport?.addEventListener("scroll", onScroll);

    const header = document.querySelector("[data-site-header]");
    const menu = document.getElementById("main-menu");
    const observer = new ResizeObserver(onScroll);
    if (header) observer.observe(header);
    if (menu) observer.observe(menu);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.visualViewport?.removeEventListener("resize", onScroll);
      window.visualViewport?.removeEventListener("scroll", onScroll);
      observer.disconnect();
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
