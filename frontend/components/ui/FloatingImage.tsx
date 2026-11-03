"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

type Props = {
  src: string | null;
  visible: boolean;
};

export default function FloatingImage({ src, visible }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [shownSrc, setShownSrc] = useState<string | null>(src);

  if (src && src !== shownSrc) setShownSrc(src);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    gsap.set(box, {
      xPercent: -50,
      yPercent: -50,
      scale: 0.15,
      borderRadius: "50%",
    });

    const moveX = gsap.quickTo(box, "x", { duration: 0.6, ease: "power3.out" });
    const moveY = gsap.quickTo(box, "y", { duration: 0.6, ease: "power3.out" });
    const tilt = gsap.quickTo(box, "rotation", {
      duration: 1,
      ease: "elastic.out(1, 0.5)",
    });

    let lastX: number | null = null;
    let timer: ReturnType<typeof setTimeout>;

    const onMove = (e: MouseEvent) => {
      moveX(e.clientX);
      moveY(e.clientY);

      const speed = lastX === null ? 0 : e.clientX - lastX;
      lastX = e.clientX;

      tilt(gsap.utils.clamp(-15, 15, speed * 0.4));

      clearTimeout(timer);
      timer = setTimeout(() => tilt(0), 60);
    };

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
      scale: visible ? 1 : 0.15,
      duration: 0.7,
      ease: "power3.out",
      overwrite: "auto",
    });

    gsap.to(box, {
      borderRadius: visible ? "0%" : "50%",
      duration: 0.5,
      ease: "power1.inOut",
      overwrite: "auto",
    });
  }, [visible]);

  return (
    <div
      ref={boxRef}
      className="
        z-50 overflow-hidden
        h-52 w-52
        pointer-events-none
        fixed top-0 left-0 wide:h-220 wide:w-220 invisible
        md:h-120 md:w-120
      "
    >
      {shownSrc && (
        <Image
          src={shownSrc}
          alt=""
          fill
          sizes="400px"
          className="
            object-cover
          "
        />
      )}
    </div>
  );
}
