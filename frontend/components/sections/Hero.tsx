import Image from "next/image";
import Navbar from "../layout/Navbar";
import StatCard from "../ui/StatCard";

export default function Hero() {
  return (
    <section
      className="
        flex flex-col overflow-hidden
        min-h-screen w-full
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
          relative items-start justify-between gap-4 wide:px-24 wide:pt-12
          md:px-12 md:pt-10
        "
      >
        <Navbar />
        <Image
          src="/images/netify-logo.png"
          alt="Netify Academy Logo"
          width={4910}
          height={1621}
          priority
          className="
            h-auto w-20
            shrink-0 wide:w-46
            md:w-30
          "
        />
      </header>
      <div
        className="
          z-20 flex flex-col
          mt-auto px-5 pb-10
          relative items-center gap-8 landscape:flex-row landscape:justify-between wide:w-full wide:px-24 wide:pb-24 wide:gap-12
          md:flex-row md:px-12 md:pb-14 md:items-end md:justify-between
        "
      >
        <div
          className="
            max-w-2xl
            wide:max-w-4xl
          "
        >
          <h1
            className="
              text-4xl font-bold leading-[1.1] tracking-[0.12em] text-[#FFCC00]
              uppercase wide:text-9xl
              md:text-5xl
              lg:text-7xl
            "
          >
            Netify
            <br />
            <span
              className="
                text-white/90
              "
            >
              Academy
            </span>
          </h1>
          <p
            className="
              max-w-xl
              mt-2
              text-1 leading-relaxed
              wide:mt-7 wide:max-w-5xl wide:text-3xl wide:text-justify
              md:mt-4 md:text-5
              lg:mt-6
            "
          >
            Discover a world of knowledge with engaging courses, expert
            instruction, and hands-on projects designed to help you master new
            skills at your own pace.
          </p>
        </div>

        <StatCard value="35+" label="Top mentors on our platform" />
      </div>
    </section>
  );
}
