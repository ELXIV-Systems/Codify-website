"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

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
        className={`
          flex flex-col z-100
          transition-transform
          inset-0 fixed duration-700 delay-500 ease-in-out gap-6 items-center justify-center
          ${progress >= 100 ? "-translate-y-full" : ""}
        `}
      >
        <Image
          width="1798"
          height="425"
          src="/images/codify-logo-2.png"
          alt="Codify logo for splash loading"
          className="
          w-[40vw] md:w-[30vw] wide:w-[25vw] h-auto
          "
        />

        <div
          className="
            flex
            mt-1
            items-center gap-2 wide:gap-4 wide:mt-3.5
            md:mt-2 md:gap-3
          "
        >
          <div
            className="
              w-[80vw] md:w-[70vw] wide:w-[60vw]
              relative
            "
          >
            <div
              className="
                overflow-hidden
                h-1
                bg-white/25
                rounded-full
                wide:h-2.5
                md:h-1.5
              "
            >
              <div
                style={{
                  width: `${progress}%`,
                  background: "#FFCC00E6",
                }}
                className="
                  h-full
                  rounded-full
                "
              />
            </div>
            <span
              style={{
                left: `${progress}%`,
                opacity: Math.min(progress, 3, 100 - progress) / 3,

                background: "#FFCC00",
                boxShadow: "0 0 10px 3px #FFCC00, 0 0 26px 8px #FFCC0088",
              }}
              className="
                h-1 w-1
                rounded-full
                wide:h-2.5 wide:w-2.5 absolute top-1/2 -translate-x-1/2 -translate-y-1/2
                md:h-1.5 md:w-1.5
              "
            />
          </div>
        </div>
        <span
          className="
            text-6xl text-white/90
            absolute right-4 bottom-4 md:right-5 md:bottom-5 wide:right-6 wide:bottom-6 wide:text-[250px]
            md:text-[150px]
          "
        >
          {progress}
          <span className="text-white text-5xl xs:text-[54px] lg:text-6xl 2xl:text-8xl wide:text-[160px]">
            %
          </span>
        </span>
      </div>
    </>
  );
}
