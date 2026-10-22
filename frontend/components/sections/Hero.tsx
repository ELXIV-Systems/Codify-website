import Image from "next/image";
import Navbar from "../layout/Navbar";
import StatCard from "../ui/StatCard";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-hidden bg-black text-white/90">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Netify Academy Computer Lab"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div aria-hidden className="absolute inset-0 z-10 bg-black/50" />

      <header className="relative z-20 flex items-start justify-between gap-4 px-5 pt-6 md:px-12 md:pt-10">
        <Navbar />
        <Image
          src="/images/netify-logo.png"
          alt="Netify Academy Logo"
          width={100}
          height={42}
          priority
          className="h-auto w-20 shrink-0 md:w-30"
        />
      </header>

      {/* <div className="relative z-20 mt-auto flex flex-col items-center landscape:flex-row gap-8 px-5 pb-10 md:flex-row md:items-end md:justify-between md:px-12 md:pb-14"> */}
        <div className="relative z-20 mt-auto flex flex-col items-center gap-8 landscape:flex-row landscape:justify-between px-5 pb-10 md:flex-row md:items-end md:justify-between md:px-12 md:pb-14 min-[1800px]:mx-auto min-[1800px]:w-full min-[1800px]:max-w-[1700px] min-[1800px]:px-16 min-[1800px]:pb-20">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-7xl text-[#FFCC00] font-bold uppercase leading-[1.1] tracking-[0.12em] ">
            Netify
            <br />
            <span className="text-white/90">
            Academy</span>
          </h1>
          <p className="mt-2 md:mt-4 lg:mt-6 max-w-xl text-1 leading-relaxed md:text-5 ">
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
