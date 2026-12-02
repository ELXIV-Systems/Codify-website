"use client";

import Link from "next/link";
import React from "react";
import { useLenis } from "lenis/react";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#About" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Location", href: "/location" },
  { label: "Footer", href: "/#footer" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeLink, setActiveLink] = React.useState<string | null>(null);
  const [isBlinking, setIsBlinking] = React.useState(false);

  const lenis = useLenis();

  React.useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target;

      if (
        target instanceof Element &&
        !target.closest('button[aria-controls="main-menu"]')
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("click", handleOutsideClick);

    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, [isOpen]);

  const handleMenuClick = () => {
    setIsOpen((prev) => !prev);
    setIsBlinking(true);

    window.setTimeout(() => {
      setIsBlinking(false);
    }, 180);
  };

  return (
    <nav
      aria-label="Main"
      className="
    isolate flex relative items-center gap-5
    px-4 py-1 text-sm text-white
    rounded-full
    transition-all duration-100
    wide:gap-12 wide:px-14 wide:text-[24px] wide:py-2
    md:px-12 md:text-lg md:gap-8
  "
    >
      <div
        aria-hidden="true"
        className="
      absolute inset-0 -z-10 pointer-events-none
      rounded-full border border-white/20 shadow-lg
      bg-linear-to-r from-[#C40461]/20 via-[#FFCC00]/20 to-[#C40461]/20
      backdrop-blur-[3px]
    "
      />
      <button
        type="button"
        onClick={handleMenuClick}
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
        aria-controls="main-menu"
        className="
          flex flex-col
          min-[500px]:hidden
          cursor-pointer
          gap-1.5 rounded focus-visible:outline-2 focus-visible:outline-[#FFCC00]/50 landscape:hidden
        "
      >
        <span
          className={`
            h-[1.5px] w-4
            transition-colors
            duration-100
            ${isBlinking ? "bg-[#FFCC00]" : "bg-white"}
          `}
        />
        <span
          className={`
            h-[1.5px] w-4
            transition-colors
            duration-100
            ${isBlinking ? "bg-[#FFCC00]" : "bg-white"}
          `}
        />
        <span
          className={`
            h-[1.5px] w-4
            transition-colors
            duration-100
            ${isBlinking ? "bg-[#FFCC00]" : "bg-white"}
          `}
        />
      </button>

      <div
        id="main-menu"
        className={`
          flex-col
          w-48 min-[500px]:bg-transparent min-[500px]:bg-none
          mt-3 p-4
          bg-linear-to-r from-[#C40461]/20 via-[#FFCC00]/20 to-[#C40461]/20
          rounded-2xl border border-white/20
          shadow-xl
          absolute left-0 top-full gap-3 backdrop-blur-xl landscape:static landscape:flex landscape:flex-row landscape:w-auto landscape:mt-0 landscape:border-0 landscape:bg-none landscape:p-0 landscape:shadow-none landscape:backdrop-blur-none xs:static xs:mt-0 xs:flex xs:w-auto xs:flex-row xs:items-center xs:gap-8 xs:border-0 xs:bg-transparent xs:p-0 xs:shadow-none xs:backdrop-blur-none
          ${isOpen ? "flex" : "hidden xs:flex"}
        `}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            scroll={link.href.startsWith("/#") ? false : undefined}
            onClick={(e) => {
              setIsOpen(false);
              setActiveLink(link.href);
              window.setTimeout(() => {
                setActiveLink(null);
              }, 180);

              if (window.location.pathname === "/") {
                if (link.href === "/") {
                  e.preventDefault();
                  lenis?.scrollTo(0);
                } else if (link.href.startsWith("/#")) {
                  e.preventDefault();
                  lenis?.scrollTo(link.href.slice(1)); // "#About"
                }
              }
            }}
            onTouchStart={() => setActiveLink(link.href)}
            onTouchEnd={() => {
              window.setTimeout(() => {
                setActiveLink(null);
              }, 180);
            }}
            className={`
              whitespace-nowrap
              transition-colors
              duration-100
              ${activeLink === link.href ? "text-[#FFCC00]/90" : "text-white/90 hover:text-[#FFCC00]/90 focus:text-[#FFCC00]/90"}
            `}
          >
            {" "}
            {link.label}{" "}
          </Link>
        ))}
      </div>
    </nav>
  );
}
