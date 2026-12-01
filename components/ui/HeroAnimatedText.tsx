"use client";

import { useEffect, useState } from "react";

const INTRO = "Join Us to";
const TYPE_DELAY = 110;
const END_PAUSE = 1500;
const RESTART_PAUSE = 400;

export default function AnimatedText() {
  const [intro, setIntro] = useState("");

  useEffect(() => {
    let index = 0;
    let timer: number;

    const tick = () => {
      index++;
      setIntro(INTRO.slice(0, index));

      if (index >= INTRO.length) {
        timer = window.setTimeout(() => {
          index = 0;
          setIntro("");
          timer = window.setTimeout(tick, RESTART_PAUSE);
        }, END_PAUSE);
      } else {
        timer = window.setTimeout(tick, TYPE_DELAY);
      }
    };

    timer = window.setTimeout(tick, TYPE_DELAY);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      className="
        text-[white]/95
      "
    >
      <p
        className="
          text-yellow-400 text-[18px]
          wide:text-5xl
          md:text-4xl
        "
      >
        {intro}
        <span
          className="
            ml-1
            text-[white]/95
            animate-blink
            scale-y-150
            md:ml-2
          "
        >
          |
        </span>
      </p>

      <p
        className="
          max-w-xl
          text-[18px] leading-tight
          wide:text-5xl wide:max-w-[1900px]
          md:max-w-4xl md:text-4xl
        "
      >
        turn curiosity into confidence with
        <br />
        interactive, flexible lessons.
      </p>
    </div>
  );
}
