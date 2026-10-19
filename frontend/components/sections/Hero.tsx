import Image from "next/image";
import Navbar from "../layout/Navbar";
import StatCard from "../ui/StateCard";

export default function Hero() {
    return (
        <section className="relative isolate flex flex-col min-h-screen w-full bg-black text-white">
            <Image
            src="/images/hero-bg.jpg"
            alt="Netify Acanemy Computer Lab"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
            />

            <div 
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-b from-black/10 to-black/90"
            />

            <header className="flex items-start justify-between gap-4 px-5 pt-6 md:px-12 md:pt-10">
                <Navbar />
                <Image
                src="/images/netify-logo.png"
                alt="Netify Academy Logo"
                width={180}
                height={56}
                priority
                className="h-auto w-32 shrink-0 md:w-44"
                />
            </header>
            
            <div className="mt-auto flex flex-col gap-8 px-5 pb-10 md:flex-row md:items-end md:justify-between md:px-12 md:pb-14">
                <div className="max-w-2xl">
                    <h1 className="text-5xl font-bold uppercase leading-[1.1] tracking-[0.12em]             md:text-7xl">
                        Netify
                        <br />
                        Academy
                    </h1>
                    <p className="mt-5 max-w-xl text-base leading-relaxed md:text-lg">
                        Discover a world of knowledge with engaging courses, expert
                        instruction, and hands-on projects designed to help you master new
                        skills at your own pace.
                    </p>
                </div>

              <StatCard value="35+" label="Top mentors on our platform" />
            </div>

        </section>
    )
}
