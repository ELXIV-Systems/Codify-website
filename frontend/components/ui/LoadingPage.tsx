// "use client";
// import { useEffect, useRef, useState } from "react";
// import type { CSSProperties } from "react";
// import gsap from "gsap";

// //بخش اول: تنظیمات

// const COLORS = {
//   yellow: "#FFCC00",
//   pink: "#C40461",
//   purple: "#6007B1",
//   lilac: "#9D4EDD",
//   white: "#FFFFFF",
//   orange: "#FF9100",
// };

// const LOGO_SRC = "/images/netify-logo.png";
// // شروع نمایش اسم نتفای از روی عکس لوگو
// const REVEAL_START = 33.5;
// //ضخامت محو شدگی لبهٔ نمایش
// const REVEAL_FEATHER = 3;
// const LOGO_WIDTH = "clamp(240px, 70vw, 640px)";
// //نقطهٔ انتظار اسپلش لودینگ تا وقتی که همه‌ چیز کامل لود می‌شود
// const WAIT_AT = 90;

// //بخش دوم: تایپ پراپ‌ها (فانکشن آن‌کامپلت و حداقل تایم ماندگاری صفحه اسپلش لودینگ)
// type Props = {
//   onComplete?: () => void;
//   minDuration?: number;
// };

// function LoadingPage({ onComplete, minDuration = 2.4 }: Props) {
//   const rootRef = useRef<HTMLDivElement>(null);
//   const stageRef = useRef<HTMLDivElement>(null);
//   const imgRef = useRef<HTMLImageElement>(null);
//   const tipRef = useRef<HTMLSpanElement>(null);
//   const counterRef = useRef<HTMLSpanElement>(null);
//   const onCompleteRef = useRef(onComplete);
//   const [done, setDone] = useState(false);

//   useEffect(() => {
//     onCompleteRef.current = onComplete;
//   }, [onComplete]);

//   useEffect(() => {
//     const root = rootRef.current;
//     const stage = stageRef.current;
//     const img = imgRef.current;
//     const tip = tipRef.current;
//     const counter = counterRef.current;
//     if (!root || !stage || !img || !tip || !counter) return;

//     const prevOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";

//     const reduce = window.matchMedia(
//       "(prefers-reduced-motion: reduce)",
//     ).matches;

//     const prog = { v: 0 };
//     let minDone = false;
//     let assetsDone = false;
//     let exiting = false;
//     let cancelled = false;

//     const paint = () => {
//       root.style.setProperty("--p", prog.v.toFixed(3));
//       root.style.setProperty(
//         "--x",
//         (REVEAL_START + (prog.v / 100) * (100 - REVEAL_START)).toFixed(3),
//       );
//       counter.textContent = String(Math.round(prog.v));
//     };
//     paint();

//     const ctx = gsap.context(() => {
//       /* ورود: فقط یک محو شدن ساده، تا تمرکز روی افشای اسم بماند */
//       gsap.from(stage, { autoAlpha: 0, duration: 0.5, ease: "power1.out" });

//       /* درخشش بسیار ملایم سر نوار */
//       if (!reduce) {
//         gsap.to(tip, {
//           scale: 1.25,
//           duration: 0.9,
//           ease: "sine.inOut",
//           yoyo: true,
//           repeat: -1,
//         });
//       }

//       /* خروج */
//       const exit = () => {
//         if (exiting || cancelled) return;
//         exiting = true;
//         gsap
//           .timeline({
//             onComplete: () => {
//               document.body.style.overflow = prevOverflow;
//               setDone(true);
//               onCompleteRef.current?.();
//             },
//           })
//           .to(tip, {
//             scale: 2.2,
//             autoAlpha: 0,
//             duration: 0.4,
//             ease: "power2.out",
//           })
//           .to(
//             stage,
//             { autoAlpha: 0, y: -24, duration: 0.45, ease: "power2.in" },
//             "-=0.15",
//           )
//           .to(
//             root,
//             { yPercent: -100, duration: 0.9, ease: "power4.inOut" },
//             "-=0.1",
//           );
//       };

//       /* پر شدن نهایی تا ۱۰۰ */
//       const tryFinish = () => {
//         if (cancelled || !minDone || !assetsDone) return;
//         gsap.to(prog, {
//           v: 100,
//           duration: 0.7,
//           ease: "power2.inOut",
//           onUpdate: paint,
//           onComplete: () => {
//             gsap.delayedCall(0.3, exit);
//           },
//         });
//       };

//       /* پیشروی آهسته و منظم تا رسیدن به WAIT_AT */
//       gsap.to(prog, {
//         v: WAIT_AT,
//         duration: minDuration,
//         ease: "power1.inOut",
//         onUpdate: paint,
//         onComplete: () => {
//           minDone = true;
//           tryFinish();
//         },
//       });

//       /* انتظار برای بارگزاری کامل */
//       Promise.all([
//         document.fonts.ready,
//         new Promise<void>((res) => {
//           if (document.readyState === "complete") res();
//           else window.addEventListener("load", () => res(), { once: true });
//         }),
//         img.decode ? img.decode().catch(() => undefined) : Promise.resolve(),
//       ]).then(() => {
//         assetsDone = true;
//         tryFinish();
//       });
//     }, root);

//     return () => {
//       cancelled = true;
//       ctx.revert();
//       document.body.style.overflow = prevOverflow;
//     };
//   }, [minDuration]);

//   if (done) return null;

//   const rootVars = { "--p": 0, "--x": REVEAL_START } as CSSProperties;

//   return (
//     <div
//       ref={rootRef}
//       role="status"
//       aria-label="Loading"
//       style={{
//         ...rootVars,
//         background: `
//           radial-gradient(60% 50% at 12% 95%, ${COLORS.purple}55 0%, transparent 70%),
//           radial-gradient(50% 45% at 90% 8%, ${COLORS.pink}40 0%, transparent 70%),
//           radial-gradient(40% 35% at 50% 55%, ${COLORS.orange}12 0%, transparent 70%),
//           #0A0510`,
//       }}
//       className="
//         z-[9999] flex flex-col overflow-hidden
//         fixed inset-0 items-center justify-center
//       "
//     >
//       <div
//         ref={stageRef}
//         style={{ width: LOGO_WIDTH }}
//         className="
//           flex flex-col
//           items-stretch
//         "
//       >
//         {/* لوگو: کم کم نشان داده می‌شود*/}
//         <div
//           style={{
//             WebkitMaskImage: `linear-gradient(90deg, #000 calc(var(--x) * 1%), transparent calc(var(--x) * 1% + ${REVEAL_FEATHER}%))`,
//             maskImage: `linear-gradient(90deg, #000 calc(var(--x) * 1%), transparent calc(var(--x) * 1% + ${REVEAL_FEATHER}%))`,
//           }}
//         >
//           {/* eslint-disable-next-line @next/next/no-img-element */}
//           <img
//             ref={imgRef}
//             src={LOGO_SRC}
//             alt=""
//             aria-hidden="true"
//             draggable={false}
//             className="
//               block
//               h-auto w-full
//               select-none
//             "
//           />
//         </div>

//         {/* نوار + درصد */}
//         <div
//           className="
//             flex
//             mt-10
//             items-center gap-5
//           "
//         >
//           <div
//             className="
//               flex-1
//               h-[4px]
//               bg-white/15
//               rounded-full
//               relative
//             "
//           >
//             <div
//               style={{
//                 width: "calc(var(--p) * 1%)",
//                 background: `linear-gradient(90deg, ${COLORS.purple}, ${COLORS.pink} 55%, ${COLORS.yellow})`,
//               }}
//               className="
//                 h-full
//                 rounded-full
//                 absolute left-0 top-0
//               "
//             />
//             {/* سر نوار: زرد درخشان */}
//             <span
//               ref={tipRef}
//               style={{
//                 left: "calc(var(--p) * 1%)",
//                 opacity: "calc(min(var(--p), 3) / 3)",
//                 background: COLORS.yellow,
//                 boxShadow: `0 0 10px 3px ${COLORS.yellow}, 0 0 26px 8px ${COLORS.yellow}88`,
//               }}
//               className="
//                 h-[8px] w-[8px]
//                 rounded-full
//                 absolute top-1/2 -translate-x-1/2 -translate-y-1/2
//               "
//             />
//           </div>

//           <div
//             style={{ color: COLORS.yellow }}
//             className="
//               min-w-[3.6ch]
//               text-right font-heading text-2xl font-semibold leading-none
//               tabular-nums
//             "
//           >
//             <span ref={counterRef}>0</span>%
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default LoadingPage;

// const COLORS = {
//   yellow: "#FFCC00",
//   pink: "#C40461",
//   purple: "#6007B1",
//   lilac: "#9D4EDD",
//   white: "#FFFFFF",
//   orange: "#FF9100",
// };

"useClient";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function LoadingPage() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (progress >= 100) return;

    const time = window.setTimeout(() => setProgress((p) => p + 1), 30);
    return () => window.clearTimeout(time);
  }, [progress]);

  return (
    <div
      style={{
        background: `
          radial-gradient(60% 50% at 12% 95%, #6007B155 0%, transparent 70%),
          radial-gradient(50% 45% at 90% 8%, #C4046140 0%, transparent 70%),
          radial-gradient(40% 35% at 50% 55%, #FF8A0012 0%, transparent 70%),
          #0A0510`,
      }}
      className="
        flex flex-col
        min-h-screen
        gap-6 items-center justify-center
      "
    >
      <Image
        width="4910"
        height="1621"
        src="/images/netify-logo.png"
        alt="Netify logo for splash loading"
        className="
          w-[30vw] h-auto
        "
      />

      <div
        className="
          flex
          mt-1
          items-center gap-2 wide:gep-4 wide:mt-3.5
          md:mt-2 md:gep-3
        "
      >
        <div
          className="
            w-[30vw]
            relative
          "
        >
          <div
            className="
              overflow-hidden
              h-1
              bg-white/25
              rounded-full
              wide:h-2.5
              md:h-1.5
            "
          >
            <div
              style={{
                width: `${progress}%`,
                background: "#FFCC00E6",
              }}
              className="
                h-full
                rounded-full
              "
            />
          </div>
          <span
            style={{
              left: `${progress}%`,
              opacity: Math.min(progress, 3, 100 - progress) / 3,
              
              background: "#FFCC00",
              boxShadow: "0 0 10px 3px #FFCC00, 0 0 26px 8px #FFCC0088",
            }}
            className="
              h-1 w-1 md:h-1.5 wide:h-2.5 md:w-1.5 wide:w-2.5
              rounded-full
              absolute top-1/2 -translate-x-1/2 -translate-y-1/2
            "
          />
        </div>
        <span
          className="
            text-md text-white/90
            wide:text-2xl
            md:text-xl
          "
        >
          {progress}%
        </span>
      </div>
    </div>
  );
}
