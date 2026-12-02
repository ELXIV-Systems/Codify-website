import HeroV2 from "@/components/sections/Hero";
import AboutUS from "@/app/about-us/page";
import Footer from "@/components/sections/Footer";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import TopMask from "@/components/layout/TopMask";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      <SmoothScroll>
        <AnimatedBackground />
        <main>
          <HeroV2 />
          <TopMask>
            <AboutUS />
          </TopMask>
          <TopMask>
            <Footer />
          </TopMask>
        </main>
      </SmoothScroll>
    </>
  );
}
