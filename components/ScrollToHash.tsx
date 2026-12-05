"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";

export default function ScrollToHash() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis || pathname !== "/") return;

    const hash = window.location.hash;
    if (!hash) return;

    lenis.scrollTo(0, { immediate: true });
    const t = window.setTimeout(() => {
      lenis.scrollTo(hash);
    }, 300);

    return () => window.clearTimeout(t);
  }, [pathname, lenis]);

  return null;
}
