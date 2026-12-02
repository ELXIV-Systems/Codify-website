import Image from "next/image";
import Navbar from "./Navbar";

export default function SiteHeader() {
  return (
    <header
      data-site-header
      className="
        fixed inset-x-0 top-0 z-50
        flex items-start justify-between gap-4
        px-5 pt-6
        md:px-12 md:pt-10
        wide:px-24 wide:pt-12
      "
    >
      <Navbar />
      <Image
        src="/images/codify-logo.png"
        alt="Codify Academy Logo"
        width={603}
        height={529}
        className="
          h-auto w-10
          shrink-0 wide:w-24
          md:w-18
        "
      />
    </header>
  );
}