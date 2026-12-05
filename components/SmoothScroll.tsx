"use client";

import { ReactLenis } from "lenis/react";
import ScrollToHash from "./ScrollToHash";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
      <ScrollToHash />
      {children}
    </ReactLenis>
  );
}
