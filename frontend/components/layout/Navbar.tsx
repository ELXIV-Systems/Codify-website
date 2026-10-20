import Link from "next/link";

const links = [
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
  { label: "Location", href: "#location" },
];

export default function Navbar() {
  return (
    <nav
      aria-label="Main"
      className="flex items-center gap-5 rounded-full border border-white/20 bg-linear-to-r from-[#C40461]/20 via-[#FFCC00]/20 to-[#C40461]/20 px-6 py-3 text-sm text-white md:gap-8 backdrop-blur-[2px] md:px-8 md:text-base shadow-lg"
    >
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-white/90 transition-colors hover:text-[#FFCC00]"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}