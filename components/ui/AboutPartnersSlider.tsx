"use client";
import PartnerCard, { Partner } from "./AboutPartnerCard";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const SPEED = 50;

export default function PartnersSlider({ partners }: { partners: Partner[] }) {
  const ulRef = useRef<HTMLUListElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ul = ulRef.current;
    const group = groupRef.current;
    if (!ul || !group) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let tween: gsap.core.Tween | null = null;

    const build = () => {
      tween?.kill();
      gsap.set(ul, { x: 0 });
      const width = group.offsetWidth;
      if (!width) return;

      tween = gsap.to(ul, {
        x: -width,
        duration: width / SPEED,
        ease: "none",
        repeat: -1,
      });
    };

    build();

    const observer = new ResizeObserver(build);
    observer.observe(group);

    return () => {
      observer.disconnect();
      tween?.kill();
    };
  }, [partners.length]);

  return (
    <div
      className="
        overflow-hidden
        w-[96%]
        mx-auto
      "
    >
      <ul
        ref={ulRef}
        className="
          flex
          w-max
        "
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            ref={copy === 0 ? groupRef : undefined}
            aria-hidden={copy === 1}
            className="
              flex
              shrink-0
            "
          >
            {partners.map((partner) => (
              <li
                key={`${copy}-${partner.name}`}
                className="
                  w-[75vw]
                  mx-1
                  wide:mx-2 shrink-0 wide:w-[20vw]
                  md:w-[25vw]
                "
              >
                <PartnerCard name={partner.name} logo={partner.logo} />
              </li>
            ))}
          </div>
        ))}
      </ul>
    </div>
  );
}
