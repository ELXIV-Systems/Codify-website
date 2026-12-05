"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";

import gsap from "gsap";

import SectionTitle from "./SectionTitle";

type Slot = { x: number; y: number; scale: number };

type Layout = {
  desktop: boolean;
  big: number;
  width: number;
  height: number;
  slots: Slot[];
  boxW: number;
  nameFs: number;
  descFs: number;
};

type Info = { leader: number; slot: number; open: boolean };

const MD_BREAKPOINT = 768;
const ASPECT_MIN = 1;
const GAP = 24;
const SIDE_PADDING = 16;
const TITLE_RESERVE = 120;
const SMALL_MAX = 450;
const MOBILE_BIG_MAX = 520;

const SIZE_FACTOR = 0.84;

const BOX_GAP = 40;
const BOX_MIN = 280;
const BOX_MAX = 560;
const BOX_VW_RATIO = 0.28;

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
    alt: "Alex Morgan",
    name: "Alex Morgan",
    description:
      "With a strong passion for innovation and technology, Alex focuses on driving strategic growth, building meaningful partnerships, and ensuring CODiFY continues to deliver valuable learning experiences.",
  },
  {
    src: "/images/leaders/leader-2.png",
    alt: "Olivia Bennett",
    name: "Olivia Bennett",
    description:
      "Dedicated to educational excellence, Olivia works to create engaging learning experiences, support academic development, and help students build the knowledge and confidence needed for their future careers.",
  },
  {
    src: "/images/leaders/leader-3.png",
    alt: "Ethan Brooks",
    name: "Ethan Brooks",
    description:
      "Focused on operational excellence and student success, Ethan helps coordinate daily activities, strengthen the learning environment, and turn CODiFY's educational vision into meaningful results.",
  },
];

const styles = {
  root: "flex flex-col h-svh pt-22 md:pt-30 wide:pt-34 items-center text-white",
  body: "flex flex-1 w-full items-center justify-center",
  row: "flex items-center",
  infoBox:
    "flex flex-col justify-center overflow-y-auto rounded-2xl border border-white/15 bg-white/5 backdrop-blur-sm",
  infoBar: "mb-4 h-1 w-14 rounded-full bg-[#FFCC00]",
  infoName: "font-semibold text-[#FFCC00E6]",
  infoText: "mt-3 text-white/90",
  photos: "relative",
  photo:
    "absolute top-0 left-0 overflow-hidden rounded-lg will-change-transform touch-manipulation",
  photoImage: "object-cover",
  overlay:
    "pointer-events-none absolute z-10 flex items-end overflow-hidden rounded-lg transition-opacity duration-300",
  overlayPanel: "w-full bg-black/65",
  overlayName: "font-semibold text-[#FFCC00E6]",
  overlayText: "mt-1 text-white/95",
};

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function computeLayout(): Layout {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const availW = vw - SIDE_PADDING * 2;
  const availH = vh - TITLE_RESERVE;

  const sideBySide = vw >= MD_BREAKPOINT && vw / vh >= ASPECT_MIN;

  if (sideBySide) {
    const boxDesired = clamp(vw * BOX_VW_RATIO, BOX_MIN, BOX_MAX);
    const small =
      Math.max(
        40,
        Math.min(
          SMALL_MAX,
          (availW - 2 * GAP - BOX_GAP - boxDesired) / 3,
          (availH - GAP) / 2,
        ),
      ) * SIZE_FACTOR;
    const big = small * 2 + GAP;
    const s = small / big;
    const photosW = big + GAP + small;
    const boxW = Math.max(200, Math.min(BOX_MAX, availW - photosW - BOX_GAP));
    return {
      desktop: true,
      big,
      width: photosW,
      height: big,
      slots: [
        { x: 0, y: 0, scale: 1 },
        { x: big + GAP, y: 0, scale: s },
        { x: big + GAP, y: small + GAP, scale: s },
      ],
      boxW,
      nameFs: clamp(boxW * 0.085, 24, 44),
      descFs: clamp(boxW * 0.04, 15, 22),
    };
  }

  const big =
    Math.max(80, Math.min(MOBILE_BIG_MAX, availW, (availH - GAP / 2) / 1.5)) *
    SIZE_FACTOR;
  const small = (big - GAP) / 2;
  const s = small / big;
  return {
    desktop: false,
    big,
    width: big,
    height: big + GAP + small,
    slots: [
      { x: 0, y: 0, scale: 1 },
      { x: 0, y: big + GAP, scale: s },
      { x: small + GAP, y: big + GAP, scale: s },
    ],
    boxW: 0,
    nameFs: 0,
    descFs: 0,
  };
}

function getOverlay(layout: Layout | null, info: Info) {
  if (!layout || layout.desktop) return null;
  const slot = layout.slots[info.slot] ?? layout.slots[0];
  const size = layout.big * slot.scale;
  return {
    x: slot.x,
    y: slot.y,
    size,
    nameFs: clamp(size * 0.085, 12, 30),
    descFs: clamp(size * 0.052, 10, 20),
    leader: LEADERS[info.leader],
  };
}

export default function LeadershipManagement() {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const infoRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [info, setInfo] = useState<Info>({ leader: 0, slot: 0, open: false });

  const orderRef = useRef<number[]>([0, 1, 2]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const callRef = useRef<gsap.core.Tween | null>(null);
  const animatingRef = useRef(false);

  const overlay = getOverlay(layout, info);

  function handleItemClick(i: number) {
    if (!layout || layout.desktop || animatingRef.current) return;
    setInfo((p) =>
      p.open && p.leader === i
        ? { ...p, open: false }
        : { leader: i, slot: orderRef.current.indexOf(i), open: true },
    );
  }

  useLayoutEffect(() => {
    function update() {
      const next = computeLayout();
      setLayout((prev) =>
        prev &&
        prev.desktop === next.desktop &&
        prev.big === next.big &&
        prev.width === next.width &&
        prev.height === next.height &&
        prev.boxW === next.boxW
          ? prev
          : next,
      );
      setInfo((p) => (p.open ? { ...p, open: false } : p));
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    function onDown(e: PointerEvent) {
      const t = e.target as Element | null;
      if (t && t.closest("[data-leader-item]")) return;
      setInfo((p) => (p.open ? { ...p, open: false } : p));
    }
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  useLayoutEffect(() => {
    if (!layout) return;
    const items = itemRefs.current;
    const infoEl = infoRef.current;
    const nameEl = nameRef.current;
    const descEl = descRef.current;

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

    const setInfoText = (leaderIdx: number) => {
      if (nameEl) nameEl.textContent = LEADERS[leaderIdx].name;
      if (descEl) descEl.textContent = LEADERS[leaderIdx].description;
    };

    if (infoEl) {
      setInfoText(orderRef.current[0]);
      gsap.set(infoEl, { opacity: 1, y: 0 });
    }

    const runCycle = () => {
      setInfo((p) => (p.open ? { ...p, open: false } : p));
      animatingRef.current = true;

      const [bigIdx, topIdx, lastIdx] = orderRef.current;
      const bigEl = items[bigIdx];
      const topEl = items[topIdx];
      const lastEl = items[lastIdx];
      if (!bigEl || !topEl || !lastEl) {
        animatingRef.current = false;
        return;
      }
      const [s0, s1, s2] = layout.slots;

      gsap.set(topEl, { zIndex: 3 });
      gsap.set(bigEl, { zIndex: 2 });
      gsap.set(lastEl, { zIndex: 1 });

      const tl = gsap.timeline({
        onComplete: () => {
          orderRef.current = [topIdx, lastIdx, bigIdx];
          animatingRef.current = false;
          setInfo((p) => (p.open ? { ...p, open: false } : p));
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

      if (infoEl) {
        tl.to(
          infoEl,
          { opacity: 0, y: -10, duration: NAME_FADE, ease: "power2.in" },
          0,
        );
        tl.call(() => setInfoText(topIdx), [], NAME_FADE);
        tl.fromTo(
          infoEl,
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
      animatingRef.current = false;
    };
  }, [layout]);

  return (
    <div className={styles.root}>
      <SectionTitle title="Leadership & Management" highlight={["&"]} />

      <div className={styles.body}>
        {layout && (
          <div
            className={styles.row}
            style={{ gap: layout.desktop ? BOX_GAP : 0 }}
          >
            {layout.desktop && (
              <div
                className={styles.infoBox}
                style={{
                  width: layout.boxW,
                  height: layout.height,
                  padding: clamp(layout.boxW * 0.07, 20, 40),
                }}
              >
                <div ref={infoRef}>
                  <div className={styles.infoBar} />
                  <h3
                    ref={nameRef}
                    className={styles.infoName}
                    style={{ fontSize: layout.nameFs, lineHeight: 1.15 }}
                  >
                    {LEADERS[0].name}
                  </h3>
                  <p
                    ref={descRef}
                    className={styles.infoText}
                    style={{ fontSize: layout.descFs, lineHeight: 1.6 }}
                  >
                    {LEADERS[0].description}
                  </p>
                </div>
              </div>
            )}

            <div
              className={styles.photos}
              style={{ width: layout.width, height: layout.height }}
            >
              {LEADERS.map((leader, i) => (
                <div
                  key={leader.src}
                  data-leader-item
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  onClick={() => handleItemClick(i)}
                  className={styles.photo}
                  style={{ width: layout.big, height: layout.big }}
                >
                  <Image
                    src={leader.src}
                    alt={leader.alt}
                    fill
                    sizes={`${Math.round(layout.big)}px`}
                    className={styles.photoImage}
                    draggable={false}
                  />
                </div>
              ))}

              {overlay && (
                <div
                  className={styles.overlay}
                  style={{
                    left: overlay.x,
                    top: overlay.y,
                    width: overlay.size,
                    height: overlay.size,
                    opacity: info.open ? 1 : 0,
                  }}
                >
                  <div
                    className={styles.overlayPanel}
                    style={{ padding: clamp(overlay.size * 0.04, 6, 14) }}
                  >
                    <h3
                      className={styles.overlayName}
                      style={{ fontSize: overlay.nameFs, lineHeight: 1.2 }}
                    >
                      {overlay.leader.name}
                    </h3>
                    <p
                      className={styles.overlayText}
                      style={{ fontSize: overlay.descFs, lineHeight: 1.45 }}
                    >
                      {overlay.leader.description}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}