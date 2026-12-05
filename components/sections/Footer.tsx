"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { FOOTER } from "@/components/footer/footer.config";
import { getScroller } from "@/components/layout/pageScroller";
import SectionTitle from "@/components/ui/SectionTitle";

gsap.registerPlugin(ScrollTrigger);

const LINE_START = "top 85%";
const BUTTON_START = "top 80%";
const GRID_START = "top 75%";
const TOGGLE_ACTIONS = "restart reset restart reset";
const LINE_DURATION = 1.2;
const ITEM_DURATION = 0.8;
const ITEM_STAGGER = 0.12;
const ITEM_OFFSET = 40;
const ITEM_EASE = "power3.out";
const LINE_SELECTOR = "[data-footer-line]";
const BUTTON_SELECTOR = "[data-footer-button]";
const COL_SELECTOR = "[data-footer-col]";

const styles = {
  footer:
    "relative w-full px-5 pt-24 pb-6 text-white md:px-12 md:pt-32 wide:px-24 wide:pt-48",
  container: "mx-auto w-full max-w-6xl wide:max-w-[1500px]",
  line: "h-px w-full bg-linear-to-r from-[#FFCC00] via-[#C40461] to-[#6007B1]",
  ctaBox: "mt-12 flex flex-col items-start gap-8 md:mt-20",
  ctaTitle: "text-3xl md:text-5xl lg:text-7xl wide:text-[110px]",
  ctaSubtitle: "hidden",
  ctaButton:
    "rounded-full border border-white/20 bg-white/5 px-8 py-3 text-lg backdrop-blur-sm transition-colors duration-200 hover:border-[#FFCC00]/60 hover:text-[#FFCC00] wide:px-12 wide:py-5 wide:text-2xl",
  grid: "mt-16 grid gap-10 md:mt-24 md:grid-cols-3",
  columnTitle: "mb-4 text-sm uppercase tracking-widest text-[#FFCC00]",
  columnList: "flex flex-col gap-3",
  link: "text-white/70 transition-colors duration-200 hover:text-[#FFCC00]",
  wordmark:
    "mt-16 select-none bg-linear-to-b from-white/50 to-transparent bg-clip-text text-center font-heading text-[17vw] font-semibold leading-none text-transparent md:mt-24",
  copyright: "mt-6 text-center text-sm text-white/50",
};

export default function Footer() {
  const { id, cta, wordmark, columns, copyright } = FOOTER;
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = footerRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scroller = getScroller();

    const ctx = gsap.context(() => {
      gsap.set(LINE_SELECTOR, {
        scaleX: 0,
        transformOrigin: "left center",
      });
      gsap.set(BUTTON_SELECTOR, { opacity: 0, y: ITEM_OFFSET });
      gsap.set(COL_SELECTOR, { opacity: 0, y: ITEM_OFFSET });

      gsap.to(LINE_SELECTOR, {
        scaleX: 1,
        duration: LINE_DURATION,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: LINE_SELECTOR,
          scroller,
          start: LINE_START,
          toggleActions: TOGGLE_ACTIONS,
        },
      });

      gsap.to(BUTTON_SELECTOR, {
        opacity: 1,
        y: 0,
        duration: ITEM_DURATION,
        ease: ITEM_EASE,
        scrollTrigger: {
          trigger: BUTTON_SELECTOR,
          scroller,
          start: BUTTON_START,
          toggleActions: TOGGLE_ACTIONS,
        },
      });

      gsap.to(COL_SELECTOR, {
        opacity: 1,
        y: 0,
        duration: ITEM_DURATION,
        stagger: ITEM_STAGGER,
        ease: ITEM_EASE,
        scrollTrigger: {
          trigger: "[data-footer-grid]",
          scroller,
          start: GRID_START,
          toggleActions: TOGGLE_ACTIONS,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} id={id} className={styles.footer}>
      <div className={styles.container}>
        <div data-footer-line className={styles.line} />

        <div className={styles.ctaBox}>
          <SectionTitle
            title={cta.title}
            highlight={cta.highlight}
            titleClassName={styles.ctaTitle}
            subtitleClassName={styles.ctaSubtitle}
          />
          <Link
            data-footer-button
            href={cta.button.href}
            className={styles.ctaButton}
          >
            {cta.button.label}
          </Link>
        </div>

        <div data-footer-grid className={styles.grid}>
          {columns.map((col) => (
            <nav data-footer-col key={col.title} aria-label={col.title}>
              <p className={styles.columnTitle}>{col.title}</p>
              <ul className={styles.columnList}>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={styles.link}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <p aria-hidden className={styles.wordmark}>
        {wordmark}
      </p>

      <div className={styles.container}>
        <p className={styles.copyright}>{copyright}</p>
      </div>
    </footer>
  );
}