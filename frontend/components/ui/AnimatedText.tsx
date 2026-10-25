"use client";

import { useEffect, useState } from "react";

const INTRO = "Join Us to";
const DESCRIPTION =
  "turn curiosity into confidence with interactive, flexible lessons.";

export default function AnimatedText() {
  const [intro, setIntro] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    let index = 0;
    let descriptionIndex = 0;

    const introTimer = window.setInterval(() => {
      index++;
      setIntro(INTRO.slice(0, index));

      if (index >= INTRO.length) {
        window.clearInterval(introTimer);

        const descriptionTimer = window.setInterval(() => {
          descriptionIndex++;
          setDescription(DESCRIPTION.slice(0, descriptionIndex));

          if (descriptionIndex >= DESCRIPTION.length) {
            window.clearInterval(descriptionTimer);
          }
        }, 35);
      }
    }, 100);

    return () => {
      window.clearInterval(introTimer);
    };
  }, []);

  return (
    <div className="text-white">
      <p className="text-yellow-400">
        {intro}
        <span className="animate-pulse">|</span>
      </p>

      <p className="max-w-xl text-2xl leading-tight">
        {description}
      </p>
    </div>
  );
}