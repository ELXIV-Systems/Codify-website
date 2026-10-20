// import Link from "next/link";

// const links = [
//   { label: "About Us", href: "#about" },
//   { label: "Contact Us", href: "#contact" },
//   { label: "Location", href: "#location" },
// ];

// export default function Navbar() {
//   return (
//     <nav
//       aria-label="Main"
//       className="flex items-center gap-5 rounded-full border border-white/20 bg-linear-to-r from-[#C40461]/20 via-[#FFCC00]/20 to-[#C40461]/20 px-6 py-3 text-sm text-white md:gap-8 backdrop-blur-[2px] md:px-8 md:text-base shadow-lg"
//     >
//       {links.map((link) => (
//         <Link
//           key={link.href}
//           href={link.href}
//           className="text-white/90 transition-colors hover:text-[#FFCC00]"
//         >
//           {link.label}
//         </Link>
//       ))}
//     </nav>
//   );
// }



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
  const [isNavActive, setIsNavActive] = React.useState(false);

  const handleMenuClick = () => {
    setIsOpen((prev) => !prev);
    setIsBlinking(true);
    setIsNavActive(true);

    window.setTimeout(() => {
      setIsBlinking(false);
    }, 180);
    window.setTimeout(() => {
    setIsNavActive(false);
  }, 180);
  };

  return (
    <nav
      aria-label="Main"
      className={`${isNavActive ? "border-2 border-[#C40461]/50" : ""} relative flex items-center gap-5 rounded-full border border-white/20 bg-linear-to-r from-[#C40461]/20 via-[#FFCC00]/20 to-[#C40461]/20 px-6 py-3 text-sm text-white shadow-lg backdrop-blur-[2px] transition-all duration-100 hover:border-2 hover:border-[#C40461]/50 md:gap-8 md:px-8 md:text-base`}
    >
      <button
        type="button"
        onClick={handleMenuClick}
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
        aria-controls="main-menu"
        className="flex cursor-pointer flex-col gap-1.5 rounded focus-visible:outline-2 focus-visible:outline-[#FFCC00]/50 md:hidden"
      >
        <span
          className={`h-0.5 w-5 transition-colors duration-100 ${
            isBlinking ? "bg-[#FFCC00]" : "bg-white"
          }`}
        />
        <span
          className={`h-0.5 w-5 transition-colors duration-100 ${
            isBlinking ? "bg-[#FFCC00]" : "bg-white"
          }`}
        />
        <span
          className={`h-0.5 w-5 transition-colors duration-100 ${
            isBlinking ? "bg-[#FFCC00]" : "bg-white"
          }`}
        />
      </button>

      <div
        id="main-menu"
        className={`${
          isOpen ? "flex" : "hidden"
        } absolute left-0 top-full mt-3 w-48 flex-col gap-3 rounded-2xl border border-white/20 bg-linear-to-r from-[#C40461]/20 via-[#FFCC00]/20 to-[#C40461]/20 p-4 shadow-xl backdrop-blur-xl md:static md:mt-0 md:flex md:w-auto md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:bg-none md:p-0 md:shadow-none md:backdrop-blur-none`}
      >
        {links.map((link) => (
           <Link key={link.href} href={link.href} onClick={() => { setIsOpen(false); setActiveLink(link.href); window.setTimeout(() => { setActiveLink(null); }, 180); }} onTouchStart={() => setActiveLink(link.href)} onTouchEnd={() => { window.setTimeout(() => { setActiveLink(null); }, 180); }} className={`whitespace-nowrap transition-colors duration-100 ${ activeLink === link.href ? "text-[#FFCC00]" : "text-white/90 hover:text-[#FFCC00]/90 focus:text-[#FFCC00]/90" }`} > {link.label} </Link> ))}
      </div>
    </nav>
  );
}
