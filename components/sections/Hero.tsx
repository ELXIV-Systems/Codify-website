"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";

import gsap from "gsap";

import Navbar from "../layout/Navbar";
import TopMask from "../layout/TopMask";
import AnimatedCodify from "../ui/HeroAnimatedCodify";
import AnimatedText from "../ui/HeroAnimatedText";
import CardStack from "../ui/HeroCardStack";
import LoadingPage from "../ui/LoadingPage";

const styles = {
  section:
    "flex flex-col overflow-hidden min-h-svh w-full text-white/90 bg-black relative",
  startHidden: "opacity-0",
  bgBox: "z-0 absolute inset-0",
  bgImage: "absolute inset-0 z-0 object-cover object-center",
  overlay: "z-10 bg-black/60 absolute inset-0",
  header:
    "z-50 flex px-5 pt-6 fixed inset-x-0 top-0 items-start justify-between gap-4 md:px-12 md:pt-10 wide:px-24 wide:pt-12",
  logo: "h-auto w-10 shrink-0 wide:w-24 md:w-18",
  mask: "relative z-20 flex min-h-svh w-full flex-1 flex-col",
  maskBgBox: "absolute inset-0 z-0",
  maskBgImage: "object-cover object-center",
  maskOverlay: "absolute inset-0 z-0 bg-black/60",
  content:
    "z-20 flex flex-col px-5 absolute inset-x-0 top-[40%] md:top-[44%] -translate-y-1/2 items-start gap-8 portrait:relative portrait:top-auto portrait:translate-y-0 portrait:mt-auto landscape:flex-row landscape:items-center landscape:justify-between landscape:gap-6 portrait:pb-8 wide:px-24 md:px-12",
  cardStack: "shrink-0 portrait:self-center",
  wordmarkBox:
    "flex z-20 px-5 pb-0 justify-center absolute inset-x-0 bottom-0 portrait:relative portrait:translate-y-0 portrait:bottom-auto portrait:mt-2 md:px-12 wide:px-24 translate-y-[2em]",
  wordmarkSpace: "font-heading font-bold leading-none text-[15.5vw] invisible",
};

// Survives client-side navigation; resets only on a full page refresh.
let splashShown = false;

export default function Hero() {
  // Captured once on mount: true when returning from another page
  const [skip] = useState(splashShown);

  const [loaded, setLoaded] = useState(skip);
  const [bgDone, setBgDone] = useState(skip);
  const [codifyStarted, setCodifyStarted] = useState(skip);
  const [wordmarkDone, setWordmarkDone] = useState(skip);

  const headerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  const startHidden = skip ? "" : styles.startHidden;

  function handleSplashComplete() {
    splashShown = true;
    setLoaded(true);
  }

  useLayoutEffect(() => {
    if (skip || !loaded || !bgRef.current) return;

    const tween = gsap.fromTo(
      bgRef.current,
      { opacity: 0, scale: 1.15 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.8,
        ease: "power2.out",
        onComplete: () => setBgDone(true),
      },
    );
    return () => {
      tween.kill();
    };
  }, [loaded, skip]);

  useLayoutEffect(() => {
    if (skip || !bgDone || !headerRef.current) return;

    const tween = gsap.fromTo(
      headerRef.current,
      { y: -30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power3.out",
        onComplete: () => setCodifyStarted(true),
      },
    );
    return () => {
      tween.kill();
    };
  }, [bgDone, skip]);

  useLayoutEffect(() => {
    if (skip || !wordmarkDone || !contentRef.current) return;

    const tween = gsap.fromTo(
      contentRef.current,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
    );
    return () => {
      tween.kill();
    };
  }, [wordmarkDone, skip]);

  return (
    <>
      {!loaded && <LoadingPage onComplete={handleSplashComplete} />}
      <section className={styles.section}>
        <h1 className="sr-only">Codify Academy</h1>
        <div ref={bgRef} className={`${styles.bgBox} ${startHidden}`}>
          <Image
            src="/images/hero-bg.jpg"
            alt="computerlab classroom"
            fill
            priority
            sizes="100vw"
            className={styles.bgImage}
          />
        </div>

        <div aria-hidden className={styles.overlay} />

        <header
          ref={headerRef}
          data-site-header
          className={`${styles.header} ${startHidden}`}
        >
          <Navbar />
          <Image
            src="/images/codify-logo.png"
            alt="Codify Academy Logo"
            width={665}
            height={699}
            className={styles.logo}
          />
        </header>

        <TopMask className={styles.mask}>
          {(skip || bgDone) && (
            <>
              <div aria-hidden className={styles.maskBgBox}>
                <Image
                  src="/images/hero-bg.jpg"
                  alt="computerlab classroom"
                  fill
                  sizes="100vw"
                  className={styles.maskBgImage}
                />
              </div>
              <div aria-hidden className={styles.maskOverlay} />
            </>
          )}
          <div ref={contentRef} className={`${styles.content} ${startHidden}`}>
            {wordmarkDone && (
              <>
                <AnimatedText />
                <CardStack className={styles.cardStack} />
              </>
            )}
          </div>

          <div className={styles.wordmarkBox}>
            {codifyStarted ? (
              <AnimatedCodify onTypingComplete={() => setWordmarkDone(true)} />
            ) : (
              <span aria-hidden className={styles.wordmarkSpace}>
                CODiFY
              </span>
            )}
          </div>
        </TopMask>
      </section>
    </>
  );
}