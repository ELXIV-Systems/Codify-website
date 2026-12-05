"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { getHeaderCutPx } from "./pageScroller";

type TopMaskProps = {
  children: ReactNode;
  className?: string;
};

const GRADIENT =
  "linear-gradient(to bottom, transparent calc(var(--cut) + var(--offset)), #000 calc(var(--cut) + var(--offset) + var(--fade)))";

const styles = {
  root: "[--cut:0px] [--fade:24px] [--offset:80px] md:[--offset:96px] wide:[--offset:128px]",
};

const inlineStyles = {
  root: { WebkitMaskImage: GRADIENT, maskImage: GRADIENT },
};

export default function TopMask({ children, className = "" }: TopMaskProps) {
  const ref = useRef<HTMLDivElement>(null);

   useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const line = getHeaderCutPx();
      if (line > 0) el.style.setProperty("--offset", `${line}px`);
      // --cut is this layer's distance from the viewport top, which keeps the fade line on the header's bottom edge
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
      style={inlineStyles.root}
      className={`${styles.root} ${className}`}
    >
      {children}
    </div>
  );
}