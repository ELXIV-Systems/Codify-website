"use client";

import { useState } from "react";
import Image from "next/image";
import Navbar from "../layout/Navbar";
import AnimatedNetify from "../ui/AnimatedNetify";
import AnimatedText from "../ui/AnimatedText";
import CardStack from "../ui/CardStack";
import LoadingPage from "../ui/LoadingPage";

export default function HeroV2() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <LoadingPage onComplete={() => setLoaded(true)} />

      <section
        className="
          flex flex-col overflow-hidden
          h-screen w-full
          text-white/90
          bg-black
          relative
        "
      >
        <div
          className="
            z-0
            absolute inset-0
          "
        >
          <Image
            src="/images/hero-bg.webp"
            alt="Netify Academy Computer Lab"
            fill
            priority
            sizes="100vw"
            className="
              object-cover
            "
          />
        </div>
        <div
          aria-hidden
          className="
            z-10
            bg-black/50
            absolute inset-0
          "
        />
        <header
          className="
            z-20 flex
            px-5 pt-6
            relative items-start justify-between gap-4 ma:pt:10 wide:px-24 wide:pt-12
            md:px-12
          "
        >
          <Navbar />
          <Image
            src="/images/netify-logo-2.png"
            alt="Netify Academy Logo"
            width={4561}
            height={4597}
            className="
              h-auto w-8
              shrink-0 wide:w-14
              md:w-10
            "
          />
        </header>

        {/*
          حالت افقی: وسط صفحه (۴۸٪) و متن و کارت‌ها کنار هم.
          موبایل عمودی: وارد جریان صفحه می‌شود و با mt-auto به پایین (درست بالای NETiFY) می‌چسبد.
        */}
        <div
          className="
            z-20 flex
            px-5
            absolute inset-x-0 top-[48%] -translate-y-1/2
            flex-col items-start gap-8
            portrait:relative portrait:top-auto portrait:translate-y-0 portrait:mt-auto
            landscape:flex-row landscape:items-center landscape:justify-between landscape:gap-6
            wide:px-24
            md:px-12
          "
        >
          <AnimatedText />
          <CardStack className="shrink-0 portrait:self-center" />
        </div>

        {/*
          حالت افقی: چسبیده به پایین صفحه.
          موبایل عمودی: زیر بلوک بالایی در جریان صفحه. فاصله از کارت‌ها با portrait:mt-* تنظیم می‌شود.
        */}
        <div
          className="
            flex z-20
            px-5 pb-0
            justify-center absolute inset-x-0 bottom-0 wide:px-24 translate-y-[2em]
            portrait:relative portrait:bottom-auto portrait:mt-2
            md:px-12
          "
        >
          {loaded ? (
            <AnimatedNetify />
          ) : (
            /* جای خالی هم‌اندازه، تا در حالت عمودی بعد از لود چیدمان نپرد */
            <span
              aria-hidden
              className="invisible font-heading font-bold leading-none text-[15.5vw]"
            >
              NETiFY
            </span>
          )}
        </div>
      </section>
    </>
  );
}