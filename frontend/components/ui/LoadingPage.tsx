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
          width="4910"
          height="1621"
          src="/images/netify-logo.png"
          alt="Netify logo for splash loading"
          className="
            w-[20vw] h-auto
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
              w-[30vw]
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
            text-2xl text-white/90
            absolute right-2 bottom-2 wide:text-9xl
            md:text-6xl
          "
        >
          {progress}%
        </span>
      </div>
    </>
  );
}
