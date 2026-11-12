// "use client";
// import { useLayoutEffect, useRef, useState } from "react";
// import Image from "next/image";
// import gsap from "gsap";
// import SectionTitle from "./SectionTitle";

// const MD_BREAKPOINT = 768;
// const GAP = 24;
// const SIDE_PADDING = 16;
// const TITLE_RESERVE = 120;
// const SMALL_MAX = 450;
// const MOBILE_BIG_MAX = 480;

// const NAME_AREA = 48;
// const NAME_GAP = 12;
// const NAME_ALIGN = "text-left";
// const NAME_CLASS = "text-xl md:text-3xl font-semibold";
// const NAME_FADE = 0.5;

// const MOVE_DURATION = 1.6;
// const HOLD = 3;
// const MOVE_EASE = "power3.inOut";
// const FOLLOW_DELAY = 0.18;
// const ARC_DEPTH = 0.16;
// const LIFT_DEPTH = 0.16;

// const LEADERS = [
//   {
//     src: "/images/leaders/leader-1.png",
//     alt: "leader 1",
//     name: "Leader One",
//     description:
//       "Short description about leader one. Short description about leader one. Short description about leader one.",
//   },
//   {
//     src: "/images/leaders/leader-2.png",
//     alt: "leader 2",
//     name: "Leader Two",
//     description:
//       "Short description about leader two. Short description about leader two. Short description about leader two.",
//   },
//   {
//     src: "/images/leaders/leader-3.jpg",
//     alt: "leader 3",
//     name: "Leader Three",
//     description:
//       "Short description about leader three. Short description about leader three. Short description about leader three.",
//   },
// ];

// type Slot = { x: number; y: number; scale: number };
// type Layout = { big: number; width: number; height: number; slots: Slot[] };

// function computeLayout(): Layout {
//   const vw = window.innerWidth;
//   const vh = window.innerHeight;
//   const availW = vw - SIDE_PADDING * 2;

//   const availH = vh - TITLE_RESERVE - NAME_AREA - NAME_GAP;

//   if (vw >= MD_BREAKPOINT) {
//     const small = Math.max(
//       40,
//       Math.min(SMALL_MAX, (availW - 3 * GAP) / 3, (availH - GAP) / 2),
//     );
//     const big = small * 2 + GAP;
//     const s = small / big;
//     return {
//       big,
//       width: big + GAP + small,
//       height: big,
//       slots: [
//         { x: 0, y: 0, scale: 1 },
//         { x: big + GAP, y: 0, scale: s },
//         { x: big + GAP, y: small + GAP, scale: s },
//       ],
//     };
//   }

//   const big = Math.max(
//     80,
//     Math.min(MOBILE_BIG_MAX, availW, (availH - GAP / 2) / 1.5),
//   );
//   const small = (big - GAP) / 2;
//   const s = small / big;
//   return {
//     big,
//     width: big,
//     height: big + GAP + small,
//     slots: [
//       { x: 0, y: 0, scale: 1 },
//       { x: 0, y: big + GAP, scale: s },
//       { x: small + GAP, y: big + GAP, scale: s },
//     ],
//   };
// }

// export default function LeadershipManagement() {
//   const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
//   const nameRef = useRef<HTMLHeadingElement>(null);
//   const [layout, setLayout] = useState<Layout | null>(null);

//   const orderRef = useRef<number[]>([0, 1, 2]);
//   const tlRef = useRef<gsap.core.Timeline | null>(null);
//   const callRef = useRef<gsap.core.Tween | null>(null);

//   useLayoutEffect(() => {
//     const update = () => {
//       const next = computeLayout();
//       setLayout((prev) =>
//         prev &&
//         prev.big === next.big &&
//         prev.width === next.width &&
//         prev.height === next.height
//           ? prev
//           : next,
//       );
//     };
//     update();
//     window.addEventListener("resize", update);
//     return () => window.removeEventListener("resize", update);
//   }, []);

//   useLayoutEffect(() => {
//     if (!layout) return;
//     const items = itemRefs.current;
//     const nameEl = nameRef.current;

//     tlRef.current?.kill();
//     callRef.current?.kill();
//     items.forEach((el, i) => {
//       if (!el) return;
//       const slotIndex = orderRef.current.indexOf(i);
//       gsap.set(el, {
//         ...layout.slots[slotIndex],
//         transformOrigin: "0 0",
//         zIndex: 3 - slotIndex,
//       });
//     });

//     if (nameEl) {
//       nameEl.textContent = LEADERS[orderRef.current[0]].name;
//       gsap.set(nameEl, { opacity: 1, y: 0 });
//     }

//     const runCycle = () => {
//       const [bigIdx, topIdx, lastIdx] = orderRef.current;
//       const bigEl = items[bigIdx];
//       const topEl = items[topIdx];
//       const lastEl = items[lastIdx];
//       if (!bigEl || !topEl || !lastEl) return;
//       const [s0, s1, s2] = layout.slots;

//       gsap.set(topEl, { zIndex: 3 });
//       gsap.set(bigEl, { zIndex: 2 });
//       gsap.set(lastEl, { zIndex: 1 });

//       const tl = gsap.timeline({
//         onComplete: () => {
//           orderRef.current = [topIdx, lastIdx, bigIdx];
//           callRef.current = gsap.delayedCall(HOLD, runCycle);
//         },
//       });

//       const dx = s0.x - s1.x;
//       const dy = s0.y - s1.y;
//       const len = Math.hypot(dx, dy) || 1;
//       const lift = layout.big * LIFT_DEPTH;

//       const lx = (s1.x + s0.x) / 2 + (-dy / len) * lift;
//       const ly = (s1.y + s0.y) / 2 + (dx / len) * lift;
//       const q = { t: 0 };
//       tl.to(
//         q,
//         {
//           t: 1,
//           duration: MOVE_DURATION,
//           ease: MOVE_EASE,
//           onUpdate: () => {
//             const t = q.t;
//             const u = 1 - t;
//             gsap.set(topEl, {
//               x: u * u * s1.x + 2 * u * t * lx + t * t * s0.x,
//               y: u * u * s1.y + 2 * u * t * ly + t * t * s0.y,
//               scale: s1.scale + (s0.scale - s1.scale) * t,
//             });
//           },
//         },
//         0,
//       );
//       tl.to(
//         lastEl,
//         { ...s1, duration: MOVE_DURATION, ease: MOVE_EASE },
//         FOLLOW_DELAY,
//       );

//       const cx = (s0.x + s2.x) / 2;
//       const cy = Math.max(s0.y, s2.y) + layout.big * ARC_DEPTH;
//       const p = { t: 0 };
//       tl.to(
//         p,
//         {
//           t: 1,
//           duration: MOVE_DURATION,
//           ease: MOVE_EASE,
//           onUpdate: () => {
//             const t = p.t;
//             const u = 1 - t;
//             gsap.set(bigEl, {
//               x: u * u * s0.x + 2 * u * t * cx + t * t * s2.x,
//               y: u * u * s0.y + 2 * u * t * cy + t * t * s2.y,
//               scale: s0.scale + (s2.scale - s0.scale) * t,
//             });
//           },
//         },
//         0,
//       );

//       if (nameEl) {
//         tl.to(
//           nameEl,
//           { opacity: 0, y: -10, duration: NAME_FADE, ease: "power2.in" },
//           0,
//         );
//         tl.call(
//           () => {
//             nameEl.textContent = LEADERS[topIdx].name;
//           },
//           [],
//           NAME_FADE,
//         );
//         tl.fromTo(
//           nameEl,
//           { y: 10, opacity: 0 },
//           {
//             y: 0,
//             opacity: 1,
//             duration: NAME_FADE * 1.4,
//             ease: "power2.out",
//             immediateRender: false,
//           },
//           NAME_FADE,
//         );
//       }

//       tlRef.current = tl;
//     };

//     callRef.current = gsap.delayedCall(HOLD, runCycle);

//     return () => {
//       tlRef.current?.kill();
//       callRef.current?.kill();
//     };
//   }, [layout]);

//   return (
//     <div className="flex flex-col h-svh pt-2 md:pt-4 wide:pt-8 items-center text-white">
//       <SectionTitle title="Leadership & Management" highlight={["&"]} />

//       <div className="flex flex-1 w-full items-center justify-center">
//         {layout && (
//           <div className="flex flex-col">
//             <div
//               className="flex items-end"
//               style={{
//                 width: layout.big,
//                 height: NAME_AREA,
//                 marginBottom: NAME_GAP,
//               }}
//             >
//               <h3
//                 ref={nameRef}
//                 className={`w-full ${NAME_ALIGN} ${NAME_CLASS}`}
//               >
//                 {LEADERS[0].name}
//               </h3>
//             </div>

//             <div
//               className="relative"
//               style={{ width: layout.width, height: layout.height }}
//             >
//               {LEADERS.map((leader, i) => (
//                 <div
//                   key={leader.src}
//                   ref={(el) => {
//                     itemRefs.current[i] = el;
//                   }}
//                   className="absolute group top-0 left-0 overflow-hidden rounded-lg will-change-transform"
//                   style={{ width: layout.big, height: layout.big }}
//                 >
//                   <Image
//                     src={leader.src}
//                     alt={leader.alt}
//                     fill
//                     sizes={`${Math.round(layout.big)}px`}
//                     className="object-cover"
//                   />
//                   <div
//                     className={`absolute bottom-0 left-0 w-full p-2 text-white bg-black/50
//                     translate-y-full group-hover:translate-y-0 transition-transform duration-300
//                      `}
//                   >
//                     <h3
//                       className={`text-[18px] sm:text-[20px] lg:text-[26px] 2xl:text-[32px] text-[#FFCC30]
//                       wide:text-4xl`}
//                     >
//                       {leader.name}
//                     </h3>
//                     <p
//                       className={`text-[16px] sm:text-[18px] lg:text-[22px] 2xl:text-[26px] text-[#FFFFFF]/90
//                       wide:text-3xl`}
//                     >
//                       {leader.description}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

"use client";
import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import SectionTitle from "./SectionTitle";

const MD_BREAKPOINT = 768;
const GAP = 24;
const SIDE_PADDING = 16;
const TITLE_RESERVE = 120;
const SMALL_MAX = 450;
const MOBILE_BIG_MAX = 480;

const NAME_AREA = 48;
const NAME_GAP = 12;
const NAME_ALIGN = "text-left";
const NAME_CLASS = "text-xl md:text-3xl font-semibold";
const NAME_FADE = 0.5;

const MOVE_DURATION = 1.6;
const HOLD = 3;
const MOVE_EASE = "power3.inOut";
const FOLLOW_DELAY = 0.18;
const ARC_DEPTH = 0.16;
const LIFT_DEPTH = 0.16;

const LEADERS = [
  {
    src: "/images/leaders/leader-1.png",
    alt: "leader 1",
    name: "Leader One",
    description:
      "Short description about leader one. Short description about leader one. Short description about leader one.",
  },
  {
    src: "/images/leaders/leader-2.png",
    alt: "leader 2",
    name: "Leader Two",
    description:
      "Short description about leader two. Short description about leader two. Short description about leader two.",
  },
  {
    src: "/images/leaders/leader-3.jpg",
    alt: "leader 3",
    name: "Leader Three",
    description:
      "Short description about leader three. Short description about leader three. Short description about leader three.",
  },
];

type Slot = { x: number; y: number; scale: number };
type Layout = { big: number; width: number; height: number; slots: Slot[] };

function computeLayout(): Layout {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const availW = vw - SIDE_PADDING * 2;

  const availH = vh - TITLE_RESERVE - NAME_AREA - NAME_GAP;

  if (vw >= MD_BREAKPOINT) {
    const small = Math.max(
      40,
      Math.min(SMALL_MAX, (availW - 3 * GAP) / 3, (availH - GAP) / 2),
    );
    const big = small * 2 + GAP;
    const s = small / big;
    return {
      big,
      width: big + GAP + small,
      height: big,
      slots: [
        { x: 0, y: 0, scale: 1 },
        { x: big + GAP, y: 0, scale: s },
        { x: big + GAP, y: small + GAP, scale: s },
      ],
    };
  }

  const big = Math.max(
    80,
    Math.min(MOBILE_BIG_MAX, availW, (availH - GAP / 2) / 1.5),
  );
  const small = (big - GAP) / 2;
  const s = small / big;
  return {
    big,
    width: big,
    height: big + GAP + small,
    slots: [
      { x: 0, y: 0, scale: 1 },
      { x: 0, y: big + GAP, scale: s },
      { x: small + GAP, y: big + GAP, scale: s },
    ],
  };
}

export default function LeadershipManagement() {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);

  const orderRef = useRef<number[]>([0, 1, 2]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const callRef = useRef<gsap.core.Tween | null>(null);

  useLayoutEffect(() => {
    const update = () => {
      const next = computeLayout();
      setLayout((prev) =>
        prev &&
        prev.big === next.big &&
        prev.width === next.width &&
        prev.height === next.height
          ? prev
          : next,
      );
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useLayoutEffect(() => {
    if (!layout) return;
    const items = itemRefs.current;
    const nameEl = nameRef.current;

    tlRef.current?.kill();
    callRef.current?.kill();
    items.forEach((el, i) => {
      if (!el) return;
      const slotIndex = orderRef.current.indexOf(i);
      gsap.set(el, {
        ...layout.slots[slotIndex],
        transformOrigin: "0 0",
        zIndex: 3 - slotIndex,
      });
    });

    if (nameEl) {
      nameEl.textContent = LEADERS[orderRef.current[0]].name;
      gsap.set(nameEl, { opacity: 1, y: 0 });
    }

    const runCycle = () => {
      const [bigIdx, topIdx, lastIdx] = orderRef.current;
      const bigEl = items[bigIdx];
      const topEl = items[topIdx];
      const lastEl = items[lastIdx];
      if (!bigEl || !topEl || !lastEl) return;
      const [s0, s1, s2] = layout.slots;

      gsap.set(topEl, { zIndex: 3 });
      gsap.set(bigEl, { zIndex: 2 });
      gsap.set(lastEl, { zIndex: 1 });

      const tl = gsap.timeline({
        onComplete: () => {
          orderRef.current = [topIdx, lastIdx, bigIdx];
          callRef.current = gsap.delayedCall(HOLD, runCycle);
        },
      });

      const dx = s0.x - s1.x;
      const dy = s0.y - s1.y;
      const len = Math.hypot(dx, dy) || 1;
      const lift = layout.big * LIFT_DEPTH;

      const lx = (s1.x + s0.x) / 2 + (-dy / len) * lift;
      const ly = (s1.y + s0.y) / 2 + (dx / len) * lift;
      const q = { t: 0 };
      tl.to(
        q,
        {
          t: 1,
          duration: MOVE_DURATION,
          ease: MOVE_EASE,
          onUpdate: () => {
            const t = q.t;
            const u = 1 - t;
            gsap.set(topEl, {
              x: u * u * s1.x + 2 * u * t * lx + t * t * s0.x,
              y: u * u * s1.y + 2 * u * t * ly + t * t * s0.y,
              scale: s1.scale + (s0.scale - s1.scale) * t,
            });
          },
        },
        0,
      );
      tl.to(
        lastEl,
        { ...s1, duration: MOVE_DURATION, ease: MOVE_EASE },
        FOLLOW_DELAY,
      );

      const cx = (s0.x + s2.x) / 2;
      const cy = Math.max(s0.y, s2.y) + layout.big * ARC_DEPTH;
      const p = { t: 0 };
      tl.to(
        p,
        {
          t: 1,
          duration: MOVE_DURATION,
          ease: MOVE_EASE,
          onUpdate: () => {
            const t = p.t;
            const u = 1 - t;
            gsap.set(bigEl, {
              x: u * u * s0.x + 2 * u * t * cx + t * t * s2.x,
              y: u * u * s0.y + 2 * u * t * cy + t * t * s2.y,
              scale: s0.scale + (s2.scale - s0.scale) * t,
            });
          },
        },
        0,
      );

      if (nameEl) {
        tl.to(
          nameEl,
          { opacity: 0, y: -10, duration: NAME_FADE, ease: "power2.in" },
          0,
        );
        tl.call(
          () => {
            nameEl.textContent = LEADERS[topIdx].name;
          },
          [],
          NAME_FADE,
        );
        tl.fromTo(
          nameEl,
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: NAME_FADE * 1.4,
            ease: "power2.out",
            immediateRender: false,
          },
          NAME_FADE,
        );
      }

      tlRef.current = tl;
    };

    callRef.current = gsap.delayedCall(HOLD, runCycle);

    return () => {
      tlRef.current?.kill();
      callRef.current?.kill();
    };
  }, [layout]);

  return (
    <div className="flex flex-col h-svh pt-2 md:pt-4 wide:pt-8 items-center text-white">
      <SectionTitle title="Leadership & Management" highlight={["&"]} />

      <div className="flex flex-1 w-full items-center justify-center">
        {layout && (
          <div className="flex flex-col">
            <div
              className="flex items-end"
              style={{
                width: layout.big,
                height: NAME_AREA,
                marginBottom: NAME_GAP,
              }}
            >
              <h3
                ref={nameRef}
                className={`w-full ${NAME_ALIGN} ${NAME_CLASS}`}
              >
                {LEADERS[0].name}
              </h3>
            </div>

            <div
              className="relative"
              style={{ width: layout.width, height: layout.height }}
            >
              {LEADERS.map((leader, i) => (
                <div
                  key={leader.src}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  className="absolute group top-0 left-0 overflow-hidden rounded-lg will-change-transform"
                  style={{ width: layout.big, height: layout.big }}
                >
                  <Image
                    src={leader.src}
                    alt={leader.alt}
                    fill
                    sizes={`${Math.round(layout.big)}px`}
                    className="object-cover"
                  />
                  <div
                    className={`absolute bottom-0 left-0 w-full p-2 text-white bg-black/50
                    translate-y-full group-hover:translate-y-0 transition-transform duration-300
                     `}
                  >
                    <h3
                      className={`text-[18px] sm:text-[20px] lg:text-[26px] 2xl:text-[32px] text-[#FFCC30]
                      wide:text-4xl`}
                    >
                      {leader.name}
                    </h3>
                    <p
                      className={`text-[16px] sm:text-[18px] lg:text-[22px] 2xl:text-[26px] text-[#FFFFFF]/90
                      wide:text-3xl`}
                    >
                      {leader.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
