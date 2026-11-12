// "use client";

// import { useState, useLayoutEffect, useRef } from "react";
// import gsap from "gsap";
// import Image from "next/image";
// import Navbar from "../layout/Navbar";
// import AnimatedNetify from "../ui/HeroAnimatedNetify";
// import AnimatedText from "../ui/HeroAnimatedText";
// import CardStack from "../ui/HeroCardStack";
// import LoadingPage from "../ui/LoadingPage";

// export default function HeroV2() {
//   const [loaded, setLoaded] = useState(false);
//   const [wordmarkDone, setWordmarkDone] = useState(false);
//   const [netifyStarted, setNetifyStarted] = useState(false);
//   const [bgDone, setBgDone] = useState(false);

//   const headerRef = useRef<HTMLElement>(null);
//   const contentRef = useRef<HTMLDivElement>(null);
//   const bgRef = useRef<HTMLDivElement>(null);

//   // ظاهر شدن بکگراند بعد از رفتن اسپلش لودینگ
//   useLayoutEffect(() => {
//     if (!loaded || !bgRef.current) return;

//     const tween = gsap.fromTo(
//       bgRef.current,
//       { opacity: 0, scale: 1.15 },
//       {
//         opacity: 1,
//         scale: 1,
//         duration: 1.8,
//         ease: "power2.out",
//         onComplete: () => setBgDone(true),
//       },
//     );
//     return () => {
//       tween.kill();
//     };
//   }, [loaded]);

//   // پایین آمدن منو و شروع شدن نتفای
//   useLayoutEffect(() => {
//     if (!bgDone || !headerRef.current) return;

//     const tween = gsap.fromTo(
//       headerRef.current,
//       { y: -30, opacity: 0 },
//       {
//         y: 0,
//         opacity: 1,
//         duration: 0.7,
//         ease: "power3.out",
//         onComplete: () => setNetifyStarted(true),
//       },
//     );
//     return () => {
//       tween.kill();
//     };
//   }, [bgDone]);

//   //کارت‌ها و متن تایپ شونده
//   useLayoutEffect(() => {
//     if (!wordmarkDone || !contentRef.current) return;

//     const tween = gsap.fromTo(
//       contentRef.current,
//       { y: 24, opacity: 0 },
//       { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
//     );
//     return () => {
//       tween.kill();
//     };
//   }, [wordmarkDone]);

//   return (
//     <>
//       {!loaded && <LoadingPage onComplete={() => setLoaded(true)} />}
//       <section
//         className="
//           flex flex-col overflow-hidden
//           min-h-svh w-full
//           text-white/90
//           bg-black
//           relative
//         "
//       >
//         <h1 className="sr-only">Netify Academy</h1>
//         <div
//           ref={bgRef}
//           className={`z-0 absolute inset-0 opacity-0`}
//         >
//           <Image
//             src="/images/hero-bg.webp"
//             alt="Netify Academy Computer Lab"
//             fill
//             priority
//             sizes="100vw"
//             className="object-cover"
//           />
//         </div>
//         <div
//           aria-hidden
//           className="z-10 bg-black/50 absolute inset-0"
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
//               shrink-0 wide:w-16
//               md:w-10
//             "
//           />
//         </header>

//         <div
//           ref={contentRef}
//           className="
//             z-20 flex flex-col
//             px-5
//             opacity-0
//             absolute inset-x-0 top-[40%] md:top-[44%] -translate-y-1/2 items-start gap-8 portrait:relative portrait:top-auto portrait:translate-y-0 portrait:mt-auto landscape:flex-row landscape:items-center landscape:justify-between landscape:gap-6 portrait:pb-8 wide:px-24
//             md:px-12
//           "
//         >
//           {wordmarkDone && (
//             <>
//               <AnimatedText />
//               <CardStack
//                 className="
//                   shrink-0 portrait:self-center
//                 "
//               />
//             </>
//           )}
//         </div>

//         <div
//           className={`
//             flex z-20 px-5 pb-0
//             justify-center absolute inset-x-0 bottom-0
//             portrait:relative portrait:translate-y-0 portrait:bottom-auto portrait:mt-2
//             md:px-12 wide:px-24 translate-y-[2em]
//           `}
//         >
//           {netifyStarted ? (
//             <AnimatedNetify onTypingComplete={() => setWordmarkDone(true)} />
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
import AnimatedNetify from "../ui/HeroAnimatedNetify";
import AnimatedText from "../ui/HeroAnimatedText";
import CardStack from "../ui/HeroCardStack";
import LoadingPage from "../ui/LoadingPage";

export default function HeroV2() {
  const [loaded, setLoaded] = useState(false);
  const [wordmarkDone, setWordmarkDone] = useState(false);
  const [netifyStarted, setNetifyStarted] = useState(false);
  const [bgDone, setBgDone] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  // ظاهر شدن بکگراند بعد از رفتن اسپلش لودینگ
  useLayoutEffect(() => {
    if (!loaded || !bgRef.current) return;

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
  }, [loaded]);

  // پایین آمدن منو و شروع شدن نتفای
  useLayoutEffect(() => {
    if (!bgDone || !headerRef.current) return;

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
  }, [bgDone]);

  //کارت‌ها و متن تایپ شونده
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
      {!loaded && <LoadingPage onComplete={() => setLoaded(true)} />}
      <section
        className="
          flex flex-col overflow-hidden
          min-h-svh w-full
          text-white/90
          bg-black
          relative
        "
      >
        <h1 className="sr-only">Netify Academy</h1>
        <div ref={bgRef} className={`z-0 absolute inset-0 opacity-0`}>
          <Image
            src="/images/hero-bg.webp"
            alt="Netify Academy Computer Lab"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div aria-hidden className="z-10 bg-black/50 absolute inset-0" />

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
              shrink-0 wide:w-16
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
            absolute inset-x-0 top-[40%] md:top-[44%] -translate-y-1/2 items-start gap-8 portrait:relative portrait:top-auto portrait:translate-y-0 portrait:mt-auto landscape:flex-row landscape:items-center landscape:justify-between landscape:gap-6 portrait:pb-8 wide:px-24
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
          className={`
            flex z-20 px-5 pb-0
            justify-center absolute inset-x-0 bottom-0 
            portrait:relative portrait:translate-y-0 portrait:bottom-auto portrait:mt-2
            md:px-12 wide:px-24 translate-y-[2em]
          `}
        >
          {netifyStarted ? (
            <AnimatedNetify onTypingComplete={() => setWordmarkDone(true)} />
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
