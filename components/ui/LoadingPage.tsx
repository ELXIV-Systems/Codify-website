"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const styles = {
  screen:
    "flex flex-col z-100 transition-transform inset-0 fixed duration-700 delay-500 ease-in-out gap-6 items-center justify-center",
  screenDone: "-translate-y-full",
  logo: "w-[40vw] h-auto md:w-[30vw] wide:w-[25vw]",
  barRow:
    "flex mt-1 items-center gap-2 md:mt-2 md:gap-3 wide:mt-3.5 wide:gap-4",
  barWrap: "relative w-[80vw] md:w-[70vw] wide:w-[60vw]",
  track: "overflow-hidden h-1 bg-white/25 rounded-full md:h-1.5 wide:h-2.5",
  fill: "h-full rounded-full",
  glow: "absolute top-1/2 h-1 w-1 rounded-full -translate-x-1/2 -translate-y-1/2 md:h-1.5 md:w-1.5 wide:h-2.5 wide:w-2.5",
  count:
    "absolute right-4 bottom-4 text-6xl text-white/90 md:right-5 md:bottom-5 md:text-[150px] wide:right-6 wide:bottom-6 wide:text-[250px]",
  percent:
    "text-white text-5xl xs:text-[54px] lg:text-6xl 2xl:text-8xl wide:text-[160px]",
};

export default function LoadingPage({
  onComplete,
}: {
  onComplete?: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const onReady = () => setReady(true);
    if (document.readyState === "complete") onReady();
    else window.addEventListener("load", onReady);
    return () => window.removeEventListener("load", onReady);
  }, []);

  useEffect(() => {
    if (progress >= 100 || (progress >= 80 && !ready)) return;
    const time = setTimeout(
      () => setProgress((p) => p + 1),
      progress < 80 ? 30 : 15,
    );

    return () => clearTimeout(time);
  }, [progress, ready]);

  useEffect(() => {
    if (progress < 100) return;
    const t = setTimeout(() => onComplete?.(), 1200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress]);

  return (
    <>
      <style>{`
      html, body {
        overflow: hidden;
      }
    `}</style>
      <div
        style={{
          background: `
          radial-gradient(60% 50% at 12% 95%, #6007B155 0%, transparent 70%),
          radial-gradient(50% 45% at 90% 8%, #C4046140 0%, transparent 70%),
          radial-gradient(40% 35% at 50% 55%, #FF8A0012 0%, transparent 70%),
          #0A0510`,
        }}
        className={`${styles.screen} ${progress >= 100 ? styles.screenDone : ""}`}
      >
        <Image
          width="1798"
          height="425"
          src="/images/codify-logo-2.png"
          alt="Codify logo for splash loading"
          className={styles.logo}
        />

        <div className={styles.barRow}>
          <div className={styles.barWrap}>
            <div className={styles.track}>
              <div
                style={{
                  width: `${progress}%`,
                  background: "#FFCC00E6",
                }}
                className={styles.fill}
              />
            </div>
            <span
              style={{
                left: `${progress}%`,
                opacity: Math.min(progress, 3, 100 - progress) / 3,
                background: "#FFCC00",
                boxShadow: "0 0 10px 3px #FFCC00, 0 0 26px 8px #FFCC0088",
              }}
              className={styles.glow}
            />
          </div>
        </div>
        <span className={styles.count}>
          {progress}
          <span className={styles.percent}>%</span>
        </span>
      </div>
    </>
  );
}