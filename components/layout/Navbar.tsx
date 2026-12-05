"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { useLenis } from "lenis/react";

const BLINK_DURATION = 180;

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#About" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Location", href: "/location" },
  { label: "Footer", href: "/#footer" },
];

const styles = {
  nav: "isolate flex relative items-center gap-5 px-4 py-1 text-sm text-white rounded-full transition-all duration-100 wide:gap-12 wide:px-14 wide:text-[24px] wide:py-2 md:px-12 md:text-lg md:gap-8",
  glass:
    "absolute inset-0 -z-10 pointer-events-none rounded-full border border-white/20 shadow-lg bg-linear-to-r from-[#C40461]/20 via-[#FFCC00]/20 to-[#C40461]/20 backdrop-blur-[3px]",
  toggle:
    "flex flex-col min-[500px]:hidden cursor-pointer gap-1.5 rounded focus-visible:outline-2 focus-visible:outline-[#FFCC00]/50 landscape:hidden",
  bar: "h-[1.5px] w-4 transition-colors duration-100",
  barNormal: "bg-white",
  barBlink: "bg-[#FFCC00]",
  menu: "flex-col w-48 min-[500px]:bg-transparent min-[500px]:bg-none mt-3 p-4 bg-linear-to-r from-[#C40461]/20 via-[#FFCC00]/20 to-[#C40461]/20 rounded-2xl border border-white/20 shadow-xl absolute left-0 top-full gap-3 backdrop-blur-xl landscape:static landscape:flex landscape:flex-row landscape:w-auto landscape:mt-0 landscape:border-0 landscape:bg-none landscape:p-0 landscape:shadow-none landscape:backdrop-blur-none xs:static xs:mt-0 xs:flex xs:w-auto xs:flex-row xs:items-center xs:gap-8 xs:border-0 xs:bg-transparent xs:p-0 xs:shadow-none xs:backdrop-blur-none",
  menuOpen: "flex",
  menuClosed: "hidden xs:flex",
  link: "whitespace-nowrap transition-colors duration-100",
  linkNormal:
    "text-white/90 hover:text-[#FFCC00]/90 focus:text-[#FFCC00]/90",
  linkActive: "text-[#FFCC00]/90",
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState<string | null>(null);
  const [isBlinking, setIsBlinking] = useState(false);

  const lenis = useLenis();

  const barClass = `${styles.bar} ${isBlinking ? styles.barBlink : styles.barNormal}`;

  function clearActiveLater() {
    window.setTimeout(() => setActiveLink(null), BLINK_DURATION);
  }

  function handleMenuClick() {
    setIsOpen((prev) => !prev);
    setIsBlinking(true);

    window.setTimeout(() => setIsBlinking(false), BLINK_DURATION);
  }

  function handleLinkClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) {
    setIsOpen(false);
    setActiveLink(href);
    clearActiveLater();

    if (window.location.pathname === "/") {
      if (href === "/") {
        event.preventDefault();
        lenis?.scrollTo(0);
      } else if (href.startsWith("/#")) {
        event.preventDefault();
        lenis?.scrollTo(href.slice(1));
      }
    }
  }

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(event: MouseEvent) {
      const target = event.target;

      if (
        target instanceof Element &&
        !target.closest('button[aria-controls="main-menu"]')
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("click", handleOutsideClick);

    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, [isOpen]);

  return (
    <nav aria-label="Main" className={styles.nav}>
      <div aria-hidden="true" className={styles.glass} />
      <button
        type="button"
        onClick={handleMenuClick}
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
        aria-controls="main-menu"
        className={styles.toggle}
      >
        <span className={barClass} />
        <span className={barClass} />
        <span className={barClass} />
      </button>

      <div
        id="main-menu"
        className={`${styles.menu} ${isOpen ? styles.menuOpen : styles.menuClosed}`}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            scroll={link.href.startsWith("/#") ? false : undefined}
            onClick={(e) => handleLinkClick(e, link.href)}
            onTouchStart={() => setActiveLink(link.href)}
            onTouchEnd={clearActiveLater}
            className={`${styles.link} ${activeLink === link.href ? styles.linkActive : styles.linkNormal}`}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}