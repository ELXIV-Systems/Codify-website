"use client";

import Link from "next/link";
import React from "react";

const links = [
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
  { label: "Location", href: "#location" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeLink, setActiveLink] = React.useState<string | null>(null);
  const [isBlinking, setIsBlinking] = React.useState(false);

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
    window.setTimeout(() => {}, 180);
  };

  return (
    <nav
      aria-label="Main"
      className="relative flex items-center gap-5 rounded-full border border-white/20 bg-linear-to-r from-[#C40461]/20 via-[#FFCC00]/20 to-[#C40461]/20 px-4 py-1 text-sm text-white shadow-lg backdrop-blur-[2px] transition-all duration-100 md:gap-8 md:px-8 md:py-2 md:text-base"
    >
      <button
        type="button"
        onClick={handleMenuClick}
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
        aria-controls="main-menu"
        className="flex cursor-pointer flex-col gap-1.5 rounded focus-visible:outline-2 focus-visible:outline-[#FFCC00]/50 min-[500px]:hidden landscape:hidden"
      >
        <span
          className={`h-[1.5px] w-4 transition-colors duration-100 ${
            isBlinking ? "bg-[#FFCC00]" : "bg-white"
          }`}
        />
        <span
          className={`h-[1.5px] w-4 transition-colors duration-100 ${
            isBlinking ? "bg-[#FFCC00]" : "bg-white"
          }`}
        />
        <span
          className={`h-[1.5px] w-4 transition-colors duration-100 ${
            isBlinking ? "bg-[#FFCC00]" : "bg-white"
          }`}
        />
      </button>

      <div
        id="main-menu"
        className={`${
          isOpen ? "flex" : "hidden min-[500px]:flex"
        } absolute left-0 top-full mt-3 w-48 flex-col gap-3 rounded-2xl border border-white/20 bg-linear-to-r from-[#C40461]/20 via-[#FFCC00]/20 to-[#C40461]/20 min-[500px]:bg-none p-4 shadow-xl backdrop-blur-xl landscape:static landscape:flex landscape:flex-row landscape:w-auto landscape:mt-0 landscape:border-0 landscape:bg-none landscape:p-0 landscape:shadow-none landscape:backdrop-blur-none min-[500px]:static min-[500px]:mt-0 min-[500px]:flex min-[500px]:w-auto min-[500px]:flex-row min-[500px]:items-center min-[500px]:gap-8 min-[500px]:border-0 min-[500px]:bg-transparent min-[500px]:p-0 min-[500px]:shadow-none min-[500px]:backdrop-blur-none`}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => {
              setIsOpen(false);
              setActiveLink(link.href);
              window.setTimeout(() => {
                setActiveLink(null);
              }, 180);
            }}
            onTouchStart={() => setActiveLink(link.href)}
            onTouchEnd={() => {
              window.setTimeout(() => {
                setActiveLink(null);
              }, 180);
            }}
            className={`whitespace-nowrap transition-colors duration-100 ${activeLink === link.href ? "text-[#FFCC00]" : "text-white/90 hover:text-[#FFCC00]/90 focus:text-[#FFCC00]/90"}`}
          >
            {" "}
            {link.label}{" "}
          </Link>
        ))}
      </div>
    </nav>
  );
}
