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
  className="flex items-center gap-5 rounded-full border border-white/20 bg-gradient-to-r from-[#C40461]/10 via-[#FFCC00]/10 to-[#C40461]/10 px-6 py-3 text-sm text-white backdrop-blur-md md:gap-8 md:px-8 md:text-base shadow-lg"
>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-white/90 transition-colors hover:text-[#FF9100]"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}