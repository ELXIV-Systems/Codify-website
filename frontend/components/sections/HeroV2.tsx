import Image from "next/image";
import Navbar from "../layout/Navbar";
import CardStack from "../ui/CardStack";
import AnimatedNetify from "../ui/AnimatedNetify";
import AnimatedText from "../ui/AnimatedText";

export default function HeroV2() {
  return (
    <section
      className="
        flex flex-col overflow-hidden
        h-screen w-full
        text-white/90
        bg-black
        relative
      "
    >
      <div
        className="
          z-0
          absolute inset-0
        "
      >
        <Image
          src="/images/hero-bg.webp"
          alt="Netify Academy Computer Lab"
          fill
          priority
          sizes="100vw"
          className="
            object-cover
          "
        />
      </div>
      <div
        aria-hidden
        className="
          z-10
          bg-black/50
          absolute inset-0
        "
      />
      <header
        className="
          z-20 flex
          px-5 pt-6
          relative items-start justify-between gap-4 ma:pt:10 wide:px-24 wide:pt-12
          md:px-12
        "
      >
        <Navbar />
        <Image
          src="/images/netify-logo-2.png"
          alt="Netify Academy Logo"
          width={4561}
          height={4597}
          className="
            h-auto w-10
            shrink-0 wide:w-22
            md:w-14
          "
        />
      </header>

      <div
        className="
          flex z-20
          px-5 pb-0
          justify-center absolute inset-x-0 bottom-0 wide:px-24 translate-y-[2em]
          md:px-12
        "
      >
        <AnimatedNetify />
      </div>
    </section>
  );
}
