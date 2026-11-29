"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const STRENGTH = 0.35;
const MOVE_DURATION = 0.4;
const MOVE_EASE = "power3.out";
const RETURN_DURATION = 1;
const RETURN_EASE = "elastic.out(1, 0.4)";

type MagneticButtonProps = {
  children: React.ReactNode;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
};

export default function MagneticButton({
  children,
  type = "button",
  disabled = false,
  className = "",
  onClick,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const moveX = gsap.quickTo(button, "x", {
      duration: MOVE_DURATION,
      ease: MOVE_EASE,
    });
    const moveY = gsap.quickTo(button, "y", {
      duration: MOVE_DURATION,
      ease: MOVE_EASE,
    });

    const handleMove = (e: MouseEvent) => {
      const rect = button.getBoundingClientRect();
      moveX((e.clientX - (rect.left + rect.width / 2)) * STRENGTH);
      moveY((e.clientY - (rect.top + rect.height / 2)) * STRENGTH);
    };

    const handleLeave = () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: RETURN_DURATION,
        ease: RETURN_EASE,
      });
    };

    button.addEventListener("mousemove", handleMove);
    button.addEventListener("mouseleave", handleLeave);

    return () => {
      button.removeEventListener("mousemove", handleMove);
      button.removeEventListener("mouseleave", handleLeave);
      gsap.killTweensOf(button);
    };
  }, []);

  return (
    <button
      ref={buttonRef}
      type={type}
      disabled={disabled}
      className={className}
      onClick={onClick}
    >
      {children}
    </button>
  );
}