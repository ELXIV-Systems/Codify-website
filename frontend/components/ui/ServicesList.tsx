"use client";
import { useState } from "react";
import { Service } from "@/data/services";
import FloatingImage from "./FloatingImage";

type Props = {
  items: Service[];
};

export default function ServicesList({ items }: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <ul
        onMouseLeave={() => setActiveIndex(null)}
        className="
          grid grid-cols-1
          mt-2
          gap-4 wide:mt-8
          md:mt-4
        "
      >
        {items.map((item, index) => {
          const isActive = activeIndex === index;
          const isDimmed = activeIndex !== null && !isActive;

          return (
            <li
              onMouseEnter={() => setActiveIndex(index)}
              key={item.title}
              className="
                pb-4
                border-b border-white/30
              "
            >
              <article
                className={`
                  transition-all
                  duration-500 ease-out
                  ${isActive ? "translate-x-4" : ""}
                  ${isDimmed ? "opacity-30 blur-[2px]" : ""}
                `}
              >
                <h3
                  className="
                    text-2xl
                    wide:text-6xl
                    md:text-4xl
                  "
                >
                  {item.title}
                </h3>
                <p
                  className="
                    text-sm
                    wide:text-2xl
                    md:text-lg
                  "
                >
                  {item.description}
                </p>
              </article>
            </li>
          );
        })}
      </ul>
      <FloatingImage
        src={activeIndex !== null ? items[activeIndex].image : null}
      />
    </>
  );
}
