"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getScroller } from "@/components/layout/pageScroller";
import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";
import { FOOTER } from "@/components/footer/footer.config";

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

const CONTAINER = "mx-auto w-full max-w-6xl wide:max-w-[1500px]";
const LINK_STYLE =
  "text-white/70 transition-colors duration-200 hover:text-[#FFCC00]";
const COLUMN_TITLE_STYLE =
  "mb-4 text-sm uppercase tracking-widest text-[#FFCC00]";
const CTA_TITLE_SIZE = "text-3xl md:text-5xl lg:text-7xl wide:text-[110px]";
const CTA_SUBTITLE_SIZE = "hidden";
const WORDMARK_STYLE =
  "mt-16 select-none bg-linear-to-b from-white/50 to-transparent bg-clip-text text-center font-heading text-[17vw] font-semibold leading-none text-transparent md:mt-24";

export default function Footer() {
  const { id, cta, wordmark, columns, copyright } = FOOTER;
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = footerRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scroller = getScroller();

    const ctx = gsap.context(() => {
      gsap.set("[data-footer-line]", {
        scaleX: 0,
        transformOrigin: "left center",
      });
      gsap.set("[data-footer-button]", { opacity: 0, y: ITEM_OFFSET });
      gsap.set("[data-footer-col]", { opacity: 0, y: ITEM_OFFSET });

      gsap.to("[data-footer-line]", {
        scaleX: 1,
        duration: LINE_DURATION,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: "[data-footer-line]",
          scroller,
          start: LINE_START,
          toggleActions: TOGGLE_ACTIONS,
        },
      });

      gsap.to("[data-footer-button]", {
        opacity: 1,
        y: 0,
        duration: ITEM_DURATION,
        ease: ITEM_EASE,
        scrollTrigger: {
          trigger: "[data-footer-button]",
          scroller,
          start: BUTTON_START,
          toggleActions: TOGGLE_ACTIONS,
        },
      });

      gsap.to("[data-footer-col]", {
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
    <footer
      ref={footerRef}
      id={id}
      className="relative w-full px-5 pt-24 pb-6 text-white md:px-12 md:pt-32 wide:px-24 wide:pt-48"
    >
      <div className={CONTAINER}>
        <div
          data-footer-line
          className="h-px w-full bg-linear-to-r from-[#FFCC00] via-[#C40461] to-[#6007B1]"
        />

        <div className="mt-12 flex flex-col items-start gap-8 md:mt-20">
          <SectionTitle
            title={cta.title}
            highlight={cta.highlight}
            titleClassName={CTA_TITLE_SIZE}
            subtitleClassName={CTA_SUBTITLE_SIZE}
          />
          <Link
            data-footer-button
            href={cta.button.href}
            className="rounded-full border border-white/20 bg-white/5 px-8 py-3 text-lg backdrop-blur-sm transition-colors duration-200 hover:border-[#FFCC00]/60 hover:text-[#FFCC00] wide:px-12 wide:py-5 wide:text-2xl"
          >
            {cta.button.label}
          </Link>
        </div>

        <div
          data-footer-grid
          className="mt-16 grid gap-10 md:mt-24 md:grid-cols-3"
        >
          {columns.map((col) => (
            <nav data-footer-col key={col.title} aria-label={col.title}>
              <p className={COLUMN_TITLE_STYLE}>{col.title}</p>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={LINK_STYLE}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <p aria-hidden className={WORDMARK_STYLE}>
        {wordmark}
      </p>

      <div className={CONTAINER}>
        <p className="mt-6 text-center text-sm text-white/50">{copyright}</p>
      </div>
    </footer>
  );
}
