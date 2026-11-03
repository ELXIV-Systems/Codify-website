"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

type Props = {
  src: string | null;
};

export default function FloatingImage({ src }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    gsap.set(box, { xPercent: -50, yPercent: -50 });

    const moveX = gsap.quickTo(box, "x", { duration: 0.6, ease: "power3.out" });
    const moveY = gsap.quickTo(box, "y", { duration: 0.6, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      moveX(e.clientX);
      moveY(e.clientY);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={boxRef}
      className={`
        fixed top-0 left-0 z-50
        h-52 w-52 md:h-72 md:w-72 wide:h-96 wide:w-96
        overflow-hidden rounded-2xl
        pointer-events-none
        transition-opacity duration-300
        ${src ? "opacity-100" : "opacity-0"}
      `}
    >
      {src && (
        <Image
          src={src}
          alt=""
          fill
          sizes="400px"
          className="object-cover"
        />
      )}
    </div>
  );
}