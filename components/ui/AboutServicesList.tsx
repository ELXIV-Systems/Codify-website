"use client";

import { useState } from "react";
import { Service } from "@/data/services";
import FloatingImage from "./AboutFloatingImage";

type Props = {
  items: Service[];
};

const styles = {
  list: "grid grid-cols-1 mt-2 gap-4 md:mt-4 wide:mt-8",
  item: "pb-4 border-b border-white/30 group",
  article: "text-white transition-all duration-500 ease-out",
  articleActive: "translate-x-4",
  articleDimmed: "opacity-30 blur-[2px]",
  title: "text-[22px] font-bold md:text-5xl wide:text-7xl",
  number: "text-transparent [-webkit-text-stroke:1px_#FFC300]",
  description:
    "text-sm pt-2 transition-opacity duration-500 ease-out md:pt-4 md:text-2xl wide:pt-6 wide:text-5xl",
  descriptionShow: "opacity-100",
  descriptionHide: "opacity-0",
  image: "hidden xs:block",
};

export default function ServicesList({ items }: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <ul onMouseLeave={() => setActiveIndex(null)} className={styles.list}>
        {items.map((item, index) => {
          const isActive = activeIndex === index;
          const isDimmed = activeIndex !== null && !isActive;
          const [number, ...words] = item.title.split(" ");
          return (
            <li
              onMouseEnter={() => setActiveIndex(index)}
              key={item.title}
              className={styles.item}
            >
              <article
                className={`${styles.article} ${isActive ? styles.articleActive : ""} ${isDimmed ? styles.articleDimmed : ""}`}
              >
                <h3 className={styles.title}>
                  <span className={styles.number}>{number}</span>{" "}
                  {words.join(" ")}
                </h3>
                <p
                  className={`${styles.description} ${isActive ? styles.descriptionShow : styles.descriptionHide}`}
                >
                  {item.description}
                </p>
              </article>
            </li>
          );
        })}
      </ul>
      <div className={styles.image}>
        <FloatingImage
          visible={activeIndex !== null}
          src={activeIndex !== null ? items[activeIndex].image : null}
        />
      </div>
    </>
  );
}