"use client";
import PartnerCard, { Partner } from "./PartnerCard";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function PartnersSlider({ partners }: { partners: Partner[] }) {
  const itemsRef = useRef<(HTMLLIElement | null)[]>([]);
  const ulRef = useRef<HTMLUListElement>(null);
  const busyRef = useRef(false);
  const [start, setStart] = useState(0);

  const ordered = partners.map(
    (_, i) => partners[(start + i) % partners.length],
  );

  useLayoutEffect(() => {
    gsap.set(ulRef.current, { x: 0 });
  }, [start]);

  const goTo = useCallback(() => {
    if (busyRef.current) return;
    busyRef.current = true;

    const width = itemsRef.current[0]?.offsetWidth ?? 0;

    gsap.to(ulRef.current, {
      x: -width,
      duration: 1,
      ease: "power3.out",
      onComplete: () => {
        setStart((s) => (s + 1) % partners.length);
        busyRef.current = false;
      },
    });
  }, [partners.length]);

  useEffect(() => {
    const id = setInterval(goTo, 3000);
    return () => clearInterval(id);
  }, [goTo]);

  return (
    <div
      className="
        overflow-hidden
        w-[75%]
        mx-auto
        wide:w-[60%]
        md:w-[80%]
      "
    >
      <ul
        ref={ulRef}
        className="
          flex
        "
      >
        {ordered.map((partner, i) => (
          <li
            ref={(el) => {
              itemsRef.current[i] = el;
            }}
            key={partner.name}
            className="
              w-full shrink-0
              md:w-1/3
            "
          >
            <PartnerCard name={partner.name} logo={partner.logo} />
          </li>
        ))}
      </ul>
    </div>
  );
}