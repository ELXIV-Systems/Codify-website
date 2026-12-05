"use client";

import { useEffect, useRef } from "react";

import gsap from "gsap";

import PartnerCard, { Partner } from "./AboutPartnerCard";

const SPEED = 50;

const styles = {
  wrapper: "overflow-hidden w-[96%] mx-auto",
  list: "flex w-max",
  group: "flex shrink-0",
  item: "w-[75vw] mx-1 shrink-0 md:w-[25vw] wide:mx-2 wide:w-[20vw]",
};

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
    <div className={styles.wrapper}>
      <ul ref={ulRef} className={styles.list}>
        {[0, 1].map((copy) => (
          <div
            key={copy}
            ref={copy === 0 ? groupRef : undefined}
            aria-hidden={copy === 1}
            className={styles.group}
          >
            {partners.map((partner) => (
              <li key={`${copy}-${partner.name}`} className={styles.item}>
                <PartnerCard name={partner.name} logo={partner.logo} />
              </li>
            ))}
          </div>
        ))}
      </ul>
    </div>
  );
}
