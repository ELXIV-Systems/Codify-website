"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import SectionTitle from "./SectionTitle";

const MAX_TILT = 8;
const PERSPECTIVE = 900;
const IMG_ZOOM = 1.08;
const PARALLAX = 14;
const FOLLOW_DURATION = 0.6;
const FOLLOW_EASE = "power3.out";
const LEAVE_DURATION = 0.9;
const LEAVE_EASE = "power3.out";

const FS = {
  container:
    "flex flex-col items-center mt-8 min-h-svh text-white pt-8 " +
    "md:mt-12 lg:mt-16 xl:mt-20 wide:mt-24 md:pt-12 lg:pt-16 xl:pt-20 wide:pt-24",
  header: "flex flex-col items-center m-4 text-center",
  h: "text-2xl wide:text-6xl md:text-5xl text-bold ",
  headerh: "text-[#FFCC30E6]",
  p: "",
  founders: "flex flex-col md:flex-row m-8 gap-4 md:gap-16 wide:gap-72 ",
  founder:
    "relative flex flex-col items-center border border-transparent rounded-lg max-w-full " +
    "w-[288px] xs:w-[342px] md:w-[378px] xl:w-[432px] wide:w-[630px] group overflow-hidden ",
  img: "w-full aspect-[2222/2959] object-cover will-change-transform",
  caption:
    "absolute bottom-0 left-0 z-10 flex flex-col w-full max-h-full overflow-hidden " +
    "bg-[#001020]/60 backdrop-blur-[3px] px-3 pt-2 pb-3 md:px-0 md:pt-0 md:pb-0 " +
    "transition-all duration-300 ",
  captionClosed:
    "translate-y-10 opacity-0 " +
    "md:group-hover:translate-y-0 md:group-hover:opacity-100 ",
  captionOpen: "translate-y-0 opacity-100 ",
  captionh: "text-base md:text-2xl wide:text-4xl text-[#FFCC00E6]",
  captionP: "text-sm leading-snug md:text-2xl md:leading-normal wide:text-3xl ",
};

const FOUNDERS = [
  {
    src: "/images/founders/jeff-bezos.jpeg",
    alt: "Jeff Bezos Founder",
    name: "Jeff Bezos",
    text: "Jeff Bezos is a visionary entrepreneur and the founder of Amazon. His long-term thinking, customer-focused approach, and passion for innovation transformed online shopping and reshaped the global e-commerce industry.",
  },
  {
    src: "/images/founders/steve-jobs.jpg",
    alt: "Steve Jobs Founder",
    name: "Steve Jobs",
    text: "Steve Jobs was a visionary entrepreneur and co-founder of Apple. His passion for innovation, creativity, and exceptional design transformed the technology industry and changed the way people interact with the world.",
  },
];

function FounderCard({
  src,
  alt,
  name,
  text,
}: {
  src: string;
  alt: string;
  name: string;
  text: string;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [open, setOpen] = useState(false);

  const setters = useRef<{
    rotX: (v: number) => void;
    rotY: (v: number) => void;
    imgX: (v: number) => void;
    imgY: (v: number) => void;
  } | null>(null);

  useEffect(() => {
    if (!open) return;

    const close = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return;
      if (cardRef.current?.contains(e.target as Node)) return;
      setOpen(false);
    };

    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") setOpen((o) => !o);
  };

  const handleEnter = () => {
    const card = cardRef.current;
    const img = imgRef.current;
    if (!card || !img) return;

    gsap.set(card, { transformPerspective: PERSPECTIVE });

    const opts = { duration: FOLLOW_DURATION, ease: FOLLOW_EASE };
    setters.current = {
      rotX: gsap.quickTo(card, "rotationX", opts),
      rotY: gsap.quickTo(card, "rotationY", opts),
      imgX: gsap.quickTo(img, "x", opts),
      imgY: gsap.quickTo(img, "y", opts),
    };

    gsap.to(img, {
      scale: IMG_ZOOM,
      duration: LEAVE_DURATION,
      ease: LEAVE_EASE,
    });
  };

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const s = setters.current;
    if (!s) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

    s.rotY(nx * MAX_TILT);
    s.rotX(-ny * MAX_TILT);
    s.imgX(-nx * PARALLAX);
    s.imgY(-ny * PARALLAX);
  };

  const handleLeave = () => {
    const card = cardRef.current;
    const img = imgRef.current;
    if (!card || !img) return;

    setters.current = null;

    gsap.to(card, {
      rotationX: 0,
      rotationY: 0,
      duration: LEAVE_DURATION,
      ease: LEAVE_EASE,
      overwrite: "auto",
    });
    gsap.to(img, {
      x: 0,
      y: 0,
      scale: 1,
      duration: LEAVE_DURATION,
      ease: LEAVE_EASE,
      overwrite: "auto",
    });
  };

  return (
   <>
    <figure
      ref={cardRef}
      className={FS.founder}
      onPointerDown={handlePointerDown}
      onMouseEnter={handleEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <Image
        ref={imgRef}
        src={src}
        alt={alt}
        width={873}
        height={1280}
        className={FS.img}
      />

      <figcaption
        className={`${FS.caption} ${open ? FS.captionOpen : FS.captionClosed}`}
      >
        <h3 className={FS.captionh}>{name}</h3>
        <p className={FS.captionP}>{text}</p>
      </figcaption>
    </figure>
    </>
  );
}

export default function Founders() {
  return (
    <div className={FS.container}>
      <div className={FS.header}>
        <SectionTitle
          title="Meet the Founders"
          highlight={["Founders"]}
          subtitle="codify was born in 2022 from a simple belief: top-tier education shouldn't be locked behind traditional doors."
        />
      </div>

      <div className={FS.founders}>
        {FOUNDERS.map((f) => (
          <FounderCard key={f.src} {...f} />
        ))}
      </div>
      <p>The individuals featured in this section are personal inspirations of mine. I chose to include them in this project as part of my personal practice and portfolio development. They are not affiliated with CODiFY.</p>
    </div>
  );
}
