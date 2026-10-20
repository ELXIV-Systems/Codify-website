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

import { useState } from "react";
import Link from "next/link";

const links = [
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
  { label: "Location", href: "#location" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      aria-label="Main"
      className="relative rounded-full border border-white/20 bg-linear-to-r from-[#C40461]/20 via-[#FFCC00]/20 to-[#C40461]/20 px-6 py-3 text-sm text-white backdrop-blur-[2px] shadow-lg md:flex md:items-center md:gap-8 md:px-8 md:text-base"
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
        className="flex flex-col gap-1.5 md:hidden"
      >
        {" "}
        <span className="h-0.5 w-6 bg-white" />{" "}
        <span className="h-0.5 w-6 bg-white" />{" "}
        <span className="h-0.5 w-6 bg-white" />{" "}
      </button>
      <div
        className={`${isOpen ? "flex" : "hidden"} absolute px-4 top-full mt-3 flex-col gap-4 rounded-2xl border border-white/20 bg-linear-to-r from-[#C40461]/20 via-[#FFCC00]/20 to-[#C40461]/20 backdrop-blur-[2px] p-5 shadow-lg md:static md:mt-0 md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className="whitespace-nowrap text-white/90 transition-colors hover:text-[#FFCC00]"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
