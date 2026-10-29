// "use client";

// import { useState } from "react";
// import { useLayoutEffect, useRef } from "react";
// import gsap from "gsap";
// import Image from "next/image";
// import Navbar from "../layout/Navbar";
// import AnimatedNetify from "../ui/AnimatedNetify";
// import AnimatedText from "../ui/AnimatedText";
// import CardStack from "../ui/CardStack";
// import LoadingPage from "../ui/LoadingPage";

// export default function HeroV2() {
//   const [loaded, setLoaded] = useState(false);
//   const headerRef = useRef<HTMLElement>(null);

//   useLayoutEffect(() => {
//     if (!loaded || !headerRef.current) return;

//     gsap.fromTo(
//       headerRef.current,
//       { y: -30, opacity: 0 },
//       {
//         y: 0,
//         opacity: 1,
//         duration: 0.7,
//         ease: "power3.out",
//       },
//     );
//   }, [loaded]);

//   return (
//     <>
//       <LoadingPage onComplete={() => setLoaded(true)} />

//       <section
//         className="
//           flex flex-col overflow-hidden
//           min-h-svh w-full
//           text-white/90
//           bg-black
//           relative
//         "
//       >
//         <div
//           className="
//             z-0
//             absolute inset-0
//           "
//         >
//           <Image
//             src="/images/hero-bg.webp"
//             alt="Netify Academy Computer Lab"
//             fill
//             priority
//             sizes="100vw"
//             className="
//               object-cover
//             "
//           />
//         </div>
//         <div
//           aria-hidden
//           className="
//             z-10
//             bg-black/50
//             absolute inset-0
//           "
//         />
//         <header
//           ref={headerRef}
//           className="
//             z-20 flex
//             px-5 pt-6
//             opacity-0
//             relative items-start justify-between gap-4 ma:pt-10 wide:px-24 wide:pt-12
//             md:px-12
//           "
//         >
//           <Navbar />
//           <Image
//             src="/images/netify-logo-2.png"
//             alt="Netify Academy Logo"
//             width={4561}
//             height={4597}
//             className="
//               h-auto w-8
//               shrink-0 wide:w-14
//               md:w-10
//             "
//           />
//         </header>

//         <div
//           className="
//             z-20 flex flex-col
//             px-5
//             absolute inset-x-0 top-[48%] -translate-y-1/2 items-start gap-8 portrait:relative portrait:top-auto portrait:translate-y-0 portrait:mt-auto landscape:flex-row landscape:items-center landscape:justify-between landscape:gap-6 wide:px-24
//             md:px-12
//           "
//         >
//           <AnimatedText />
//           <CardStack
//             className="
//               shrink-0 portrait:self-center
//             "
//           />
//         </div>

//         <div
//           className="
//             flex z-20
//             px-5 pb-0
//             justify-center absolute inset-x-0 bottom-0 wide:px-24 translate-y-[2em] portrait:relative portrait:translate-y-0 portrait:bottom-auto portrait:mt-2
//             md:px-12
//           "
//         >
//           {loaded ? (
//             <AnimatedNetify />
//           ) : (
//             <span
//               aria-hidden
//               className="
//                 font-heading font-bold leading-none text-[15.5vw]
//                 invisible
//               "
//             >
//               NETiFY
//             </span>
//           )}
//         </div>
//       </section>
//     </>
//   );
// }

"use client";

import { useState, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import Navbar from "../layout/Navbar";
import AnimatedNetify from "../ui/AnimatedNetify";
import AnimatedText from "../ui/AnimatedText";
import CardStack from "../ui/CardStack";
import LoadingPage from "../ui/LoadingPage";

export default function HeroV2() {
  const [loaded, setLoaded] = useState(false); // اسپلش تمام شد
  const [wordmarkDone, setWordmarkDone] = useState(false); // انیمیشن NETiFY تمام شد
  const [netifyStarted, setNetifyStarted] = useState(false); // منو پایین آمد

  const headerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // مرحله ۲: منو پایین می‌آید، بعد NETiFY شروع می‌شود
  useLayoutEffect(() => {
    if (!loaded || !headerRef.current) return;

    const tween = gsap.fromTo(
      headerRef.current,
      { y: -30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power3.out",
        onComplete: () => setNetifyStarted(true),
      },
    );
    return () => {
      tween.kill();
    };
  }, [loaded]);

  // مرحله ۴: کارت‌ها و متن تایپ‌شونده
  useLayoutEffect(() => {
    if (!wordmarkDone || !contentRef.current) return;

    const tween = gsap.fromTo(
      contentRef.current,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
    );
    return () => {
      tween.kill();
    };
  }, [wordmarkDone]);

  return (
    <>
      <LoadingPage onComplete={() => setLoaded(true)} />

      <section
        className="
          flex flex-col overflow-hidden
          min-h-svh w-full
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
          ref={headerRef}
          className="
            z-20 flex
            px-5 pt-6
            opacity-0
            relative items-start justify-between gap-4 ma:pt-10 wide:px-24 wide:pt-12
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

        <div
          ref={contentRef}
          className="
            z-20 flex flex-col
            px-5
            opacity-0
            absolute inset-x-0 top-[48%] -translate-y-1/2 items-start gap-8 portrait:relative portrait:top-auto portrait:translate-y-0 portrait:mt-auto landscape:flex-row landscape:items-center landscape:justify-between landscape:gap-6 portrait:pb-8 wide:px-24
            md:px-12
          "
        >
          {wordmarkDone && (
            <>
              <AnimatedText />
              <CardStack
                className="
                  shrink-0 portrait:self-center
                "
              />
            </>
          )}
        </div>

        <div
          className="
            flex z-20
            px-5 pb-0
            justify-center absolute inset-x-0 bottom-0 wide:px-24 translate-y-[2em] portrait:relative portrait:translate-y-0 portrait:bottom-auto portrait:mt-2
            md:px-12
          "
        >
          {netifyStarted ? (
            <AnimatedNetify onComplete={() => setWordmarkDone(true)} />
          ) : (
            <span
              aria-hidden
              className="
                font-heading font-bold leading-none text-[15.5vw]
                invisible
              "
            >
              NETiFY
            </span>
          )}
        </div>
      </section>
    </>
  );
}
