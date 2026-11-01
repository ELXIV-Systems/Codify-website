"use client";
import PartnerCard, { Partner } from "./PartnerCard";
import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";

export default function PartnersSlider({ partners }: { partners: Partner[] }) {
  const itemsRef = useRef<(HTMLLIElement | null)[]>([]);
  const indexRef = useRef(0);
  const busyRef = useRef(false);

  useEffect(() => {
    itemsRef.current.forEach((el, i) => {
      if (!el) return;
      gsap.set(el, {
        x: i === 0 ? 0 : "100vw",
        autoAlpha: i === 0 ? 1 : 0,
      });
    });
  }, []);

  const goTo = useCallback((next: number) => {
    if (busyRef.current || next === indexRef.current) return;
    busyRef.current = true;

    const current = itemsRef.current[indexRef.current];
    const nextItem = itemsRef.current[next];

    if (!current || !nextItem) {
      busyRef.current = false;
      return;
    }

    gsap.to(current, {
      x: "-100vw",
      autoAlpha: 0,
      duration: 0.5,
      onComplete: () => {
        busyRef.current = false;
      },
    });

    gsap.set(nextItem, {
      x: "100vw",
      autoAlpha: 0,
    });

    gsap.to(nextItem, {
      x: 0,
      autoAlpha: 1,
      duration: 1,
      ease: "power3.out",
    });

    indexRef.current = next;
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      goTo((indexRef.current + 1) % partners.length);
    }, 3000);

    return () => clearInterval(id);
  }, [goTo, partners.length]);

  return (
    <div
      className="
        w-[85%]
        mx-auto
        md:w-1/2
        wide:w-1/4
      "
    >
      <ul
        className="
          grid grid-cols-1
        "
      >
        {partners.map((partner, i) => (
          <li
            ref={(el) => {
              itemsRef.current[i] = el;
            }}
            key={partner.name}
            className={`
              col-start-1 row-start-1
              ${i !== 0 ? "invisible" : ""}
            `}
          >
            <PartnerCard name={partner.name} logo={partner.logo} />
          </li>
        ))}
      </ul>
    </div>
  );
}
