import type { Metadata } from "next";

import { Partner } from "@/components/ui/AboutPartnerCard";
import PartnersSlider from "@/components/ui/AboutPartnersSlider";
import ScrollRevealHeading from "@/components/ui/AboutScrollRevealHeading";
import ServicesList from "@/components/ui/AboutServicesList";
import Founders from "@/components/ui/AboutFounders";
import TechSkill from "@/components/ui/AboutTechSkill";
import LeadershipManagement from "@/components/ui/AboutLeadership";
import SectionTitle from "@/components/ui/SectionTitle";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "About Us | codify Academy",
  description: "Learn about codify Academy, our mission, and our team.",
};

const partners: Partner[] = [
  { name: "Gsap", logo: "/images/partners/gsap.png" },
  { name: "Laravel", logo: "/images/partners/laravel.png" },
  { name: "Next.js", logo: "/images/partners/nextjs.png" },
  { name: "Node.js", logo: "/images/partners/nodejs.png" },
  { name: "React", logo: "/images/partners/react.png" },
  { name: "typeScript", logo: "/images/partners/typescript.png" },
];

const styles = {
  page: "overflow-x-clip w-full px-5 wide:px-24 relative md:px-12",
  firstBlock: "flex flex-col min-h-svh w-full px-2 wide:px-8 md:px-4",
  partnersSection:
    "flex flex-col overflow-x-clip pt-28 wide:pt-32 items-center md:pt-28",
  aboutSection: "my-auto pb-[12vh] wide:pb-[16vh]",
  aboutHeading: "text-3xl md:text-[64px] wide:text-9xl lg:text-[85px]",
  secondBlock: "min-h-svh w-full px-2 wide:px-24 md:px-12",
  servicesTitleSection:
    "ml-4 md:ml-8 wide:ml-16 w-fit mt-2 pt-4 text-left wide:pt-16 wide:mt-8 md:pt-8 md:mt-4",
  servicesListSection: "mt-2 pt-2 wide:mt-8 wide:pt-8 md:mt-4 md:pt-4",
  lastBlock: "min-h-svh",
};

export default function AboutUS() {
  return (
    <div id="About" className={styles.page}>
      <div className={styles.firstBlock}>
        <section
          aria-labelledby="partners-heading"
          className={styles.partnersSection}
        >
          <PartnersSlider partners={partners} />
        </section>

        <section
          aria-labelledby="about-heading"
          className={styles.aboutSection}
        >
          <ScrollRevealHeading
            id="about-heading"
            endTrigger="#About"
            segments={[
              { text: "“Building practical " },
              { text: "skills", highlight: true },
              { text: " and digital proficiency for tomorrow’s " },
              { text: "global", highlight: true },
              { text: " leaders.”" },
            ]}
            className={styles.aboutHeading}
          />
        </section>
      </div>

      <div className={styles.secondBlock}>
        <section
          aria-labelledby="mission-heading"
          className={styles.servicesTitleSection}
        >
          <SectionTitle
            title="Beyond the Classroom :"
            highlight={["Classroom"]}
            subtitle="Our Full Range of Services"
          />
        </section>

        <section
          aria-labelledby="team-heading"
          className={styles.servicesListSection}
        >
          <ServicesList items={services} />
        </section>
      </div>

      <div className={styles.lastBlock}>
        <section>
          <Founders />
        </section>
        <section>
          <TechSkill />
        </section>
        <section>
          <LeadershipManagement />
        </section>
      </div>
    </div>
  );
}