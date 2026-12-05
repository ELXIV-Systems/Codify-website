"use client";

import { useEffect, useState } from "react";

const INTRO = "Join Us to";
const TYPE_DELAY = 110;
const END_PAUSE = 1500;
const RESTART_PAUSE = 400;

const styles = {
  wrapper: "text-[white]/95",
  intro: "text-yellow-400 text-[18px] md:text-4xl wide:text-5xl",
  cursor: "ml-1 text-[white]/95 animate-blink scale-y-150 md:ml-2",
  text: "max-w-xl text-[18px] leading-tight md:max-w-4xl md:text-4xl wide:max-w-[1900px] wide:text-5xl",
};

export default function AnimatedText() {
  const [intro, setIntro] = useState("");

  useEffect(() => {
    let index = 0;
    let timer: number;

    function tick() {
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
    }

    timer = window.setTimeout(tick, TYPE_DELAY);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={styles.wrapper}>
      <p className={styles.intro}>
        {intro}
        <span className={styles.cursor}>|</span>
      </p>

      <p className={styles.text}>
        turn curiosity into confidence with
        <br />
        interactive, flexible lessons.
      </p>
    </div>
  );
}