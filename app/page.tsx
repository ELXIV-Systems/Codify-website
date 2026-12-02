import HeroV2 from "@/components/sections/Hero";
import AboutUS from "@/app/about-us/page";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import TopMask from "@/components/layout/TopMask";

export default function Home() {
  return (
    <>
      <AnimatedBackground />
      <main>
        <HeroV2 />
        <TopMask>
          <AboutUS />
        </TopMask>
      </main>
    </>
  );
}