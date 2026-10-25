"use client";

import { useEffect, useState } from "react";

const INTRO = "Join Us to";

export default function AnimatedText() {
  const [intro, setIntro] = useState("");

  useEffect(() => {
    let index = 0;

    const timer = window.setInterval(() => {
      index++;
      setIntro(INTRO.slice(0, index));

      if (index >= INTRO.length) {
        window.clearInterval(timer);
      }
    }, 100);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      className=" 
        text-white
      "
    >
      <p
        className="
          text-yellow-400 text-xl
          wide:text-3xl
          md:text-2xl
        "
      >
        {intro}
        <span
          className="scale-y-150
            ml-1
            text-white
            animate-blink
            md:ml-2
          "
        >
          |
        </span>
      </p>

      <p
        className="
          max-w-xl
          text-2xl leading-tight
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
