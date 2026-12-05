"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type Blob = {
  color: string;
  left: number;
  top: number;
  size: number;
  opacity: [number, number];
  scale: [number, number];
  drift: [number, number];
  moveTime: number;
  scaleTime: number;
  fadeTime: number;
  startAt: number;
};

const BASE_COLOR = "#0F0B0A";
const SPEED = 7;
const INTENSITY = 1;

const BLOBS: Blob[] = [
  {
    color: "#6007B1",
    left: 12,
    top: 88,
    size: 70,
    opacity: [0.3, 0.5],
    scale: [0.9, 1.15],
    drift: [14, -10],
    moveTime: 34,
    scaleTime: 26,
    fadeTime: 22,
    startAt: 5,
  },
  {
    color: "#9D4EDD",
    left: 88,
    top: 10,
    size: 55,
    opacity: [0.22, 0.4],
    scale: [0.85, 1.2],
    drift: [-12, 14],
    moveTime: 30,
    scaleTime: 24,
    fadeTime: 28,
    startAt: 12,
  },
  {
    color: "#C40461",
    left: 72,
    top: 62,
    size: 26,
    opacity: [0.18, 0.38],
    scale: [0.85, 1.38],
    drift: [-16, -12],
    moveTime: 34,
    scaleTime: 24,
    fadeTime: 24,
    startAt: 8,
  },
  {
    color: "#FF8A00",
    left: 46,
    top: 46,
    size: 40,
    opacity: [0.05, 0.2],
    scale: [0.85, 1.15],
    drift: [18, 12],
    moveTime: 38,
    scaleTime: 30,
    fadeTime: 24,
    startAt: 15,
  },
  {
    color: "#C40461",
    left: 18,
    top: 18,
    size: 24,
    opacity: [0.15, 0.34],
    scale: [0.8, 1.25],
    drift: [22, 20],
    moveTime: 24,
    scaleTime: 18,
    fadeTime: 20,
    startAt: 3,
  },
  {
    color: "#6007B1",
    left: 90,
    top: 92,
    size: 44,
    opacity: [0.25, 0.42],
    scale: [0.9, 1.2],
    drift: [-16, -14],
    moveTime: 32,
    scaleTime: 22,
    fadeTime: 26,
    startAt: 10,
  },
];

const styles = {
  root: "overflow-hidden pointer-events-none fixed inset-0 -z-10",
  blob: "bg-blob rounded-full absolute will-change-transform",
};

function softGradient(color: string) {
  return `radial-gradient(closest-side,
    ${color}FF 0%,
    ${color}D9 15%,
    ${color}A6 30%,
    ${color}73 45%,
    ${color}40 60%,
    ${color}1F 75%,
    ${color}0A 90%,
    ${color}00 100%)`;
}

export default function AnimatedBackground() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const els = gsap.utils.toArray<HTMLElement>(".bg-blob");

      els.forEach((el, i) => {
        const b = BLOBS[i];
        // Negative delay starts each blob mid-cycle so they never move in sync
        const delay = -b.startAt;

        gsap.to(el, {
          xPercent: b.drift[0],
          duration: b.moveTime / SPEED,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay,
        });
        gsap.to(el, {
          yPercent: b.drift[1],
          duration: (b.moveTime * 0.8) / SPEED,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay,
        });

        gsap.fromTo(
          el,
          { scale: b.scale[0] },
          {
            scale: b.scale[1],
            duration: b.scaleTime / SPEED,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay,
          },
        );

        gsap.fromTo(
          el,
          { opacity: b.opacity[0] * INTENSITY },
          {
            opacity: b.opacity[1] * INTENSITY,
            duration: b.fadeTime / SPEED,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay,
          },
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      style={{ backgroundColor: BASE_COLOR }}
      className={styles.root}
    >
      {BLOBS.map((b, i) => (
        <div
          key={i}
          style={{
            left: `${b.left}%`,
            top: `${b.top}%`,
            width: `${b.size}vmax`,
            height: `${b.size}vmax`,
            marginLeft: `${-b.size / 2}vmax`,
            marginTop: `${-b.size / 2}vmax`,
            background: softGradient(b.color),
            opacity: b.opacity[0] * INTENSITY,
          }}
          className={styles.blob}
        />
      ))}
    </div>
  );
}