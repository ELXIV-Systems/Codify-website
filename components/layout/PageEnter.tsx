"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { PAGE_SCROLL_ID } from "./pageScroller";

const DURATION = 0.6;
const EASE = "power2.out";

export default function PageEnter({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.opacity = "1";
      return;
    }

    const tween = gsap.fromTo(
      el,
      { opacity: 0 },
      { opacity: 1, duration: DURATION, ease: EASE, clearProps: "opacity" },
    );

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <div
      ref={ref}
      id={PAGE_SCROLL_ID}
      style={{ opacity: 0 }}
      className="page-scroll h-svh overflow-x-hidden overflow-y-auto"
    >
      {children}
    </div>
  );
}
