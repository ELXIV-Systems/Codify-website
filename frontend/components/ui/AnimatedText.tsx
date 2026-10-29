"use client";

import { useEffect, useState } from "react";

const INTRO = "Join Us to";
const TYPE_DELAY = 110; // سرعت تایپ هر حرف (میلی‌ثانیه)
const END_PAUSE = 1500; // مکث بعد از تمام شدن متن
const RESTART_PAUSE = 400; // مکث کوتاه روی حالت خالی قبل از شروع دوباره

export default function AnimatedText() {
  const [intro, setIntro] = useState("");

  useEffect(() => {
    let index = 0;
    let timer: number;

    const tick = () => {
      index++;
      setIntro(INTRO.slice(0, index));

      if (index >= INTRO.length) {
        // متن کامل شد: مکث کن، بعد از اول شروع کن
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
        text-white
      "
    >
      <p
        className="
          text-yellow-400 text-[18px]
          wide:text-3xl
          md:text-2xl
        "
      >
        {intro}
        <span
          className="
            ml-1
            text-white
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
          wide:text-4xl wide:max-w-3xl
          md:max-w-2xl md:text-3xl
        "
      >
        turn curiosity into confidence with
        <br />
        interactive, flexible lessons.
      </p>
    </div>
  );
}
