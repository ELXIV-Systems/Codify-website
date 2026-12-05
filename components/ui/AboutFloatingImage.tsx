"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import gsap from "gsap";

type Props = {
  src: string | null;
  visible: boolean;
};

const HIDDEN_SCALE = 0.15;
const MOVE_DURATION = 0.6;
const EASE = "power3.out";
const CIRCLE_RADIUS = "50%";

const styles = {
  box: "z-50 overflow-hidden h-52 w-52 pointer-events-none fixed top-0 left-0 wide:h-180 wide:w-180 invisible md:h-90 md:w-90",
  image: "object-cover",
};

export default function FloatingImage({ src, visible }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [shownSrc, setShownSrc] = useState<string | null>(src);

  // Keeps the last image on screen while the box fades out
  if (src && src !== shownSrc) setShownSrc(src);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    gsap.set(box, {
      xPercent: -50,
      yPercent: -50,
      scale: HIDDEN_SCALE,
      borderRadius: CIRCLE_RADIUS,
    });

    const moveX = gsap.quickTo(box, "x", {
      duration: MOVE_DURATION,
      ease: EASE,
    });
    const moveY = gsap.quickTo(box, "y", {
      duration: MOVE_DURATION,
      ease: EASE,
    });
    const tilt = gsap.quickTo(box, "rotation", {
      duration: 1,
      ease: "elastic.out(1, 0.5)",
    });

    let lastX: number | null = null;
    let timer: ReturnType<typeof setTimeout>;

    function onMove(e: MouseEvent) {
      moveX(e.clientX);
      moveY(e.clientY);

      const speed = lastX === null ? 0 : e.clientX - lastX;
      lastX = e.clientX;

      tilt(gsap.utils.clamp(-15, 15, speed * 0.4));

      clearTimeout(timer);
      timer = setTimeout(() => tilt(0), 60);
    }

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    gsap.to(box, {
      autoAlpha: visible ? 1 : 0,
      duration: 0.15,
      overwrite: "auto",
    });

    gsap.to(box, {
      scale: visible ? 1 : HIDDEN_SCALE,
      duration: 0.7,
      ease: EASE,
      overwrite: "auto",
    });

    gsap.to(box, {
      borderRadius: visible ? "7%" : CIRCLE_RADIUS,
      duration: 0.5,
      ease: "power1.inOut",
      overwrite: "auto",
    });
  }, [visible]);

  return (
    <div ref={boxRef} className={styles.box}>
      {shownSrc && (
        <Image
          src={shownSrc}
          alt=""
          fill
          sizes="450px"
          className={styles.image}
        />
      )}
    </div>
  );
}