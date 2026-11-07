import type { Metadata } from "next";
import AnimatedBackground from "@/components/ui/HeroAnimatedBackground";
import { Partner } from "@/components/ui/AboutPartnerCard";
import PartnersSlider from "@/components/ui/AboutPartnersSlider";
import ScrollRevealHeading from "@/components/ui/AboutScrollRevealHeading";
import ServicesList from "@/components/ui/AboutServicesList";
import { services } from "@/data/services";
import Founders from "@/components/ui/AboutFounders";
import TechSkill from "@/components/ui/AboutTechSkill";
import LeadershipManagement from "@/components/ui/AboutLeadership";
import SectionTitle from "@/components/ui/SectionTitle";

export const metadata: Metadata = {
  title: "About Us | Netify Academy",
  description: "Learn about Netify Academy, our mission, and our team.",
};

const partners: Partner[] = [
  { name: "Readers Zone", logo: "/images/partners/readerszone.jpeg" },
  { name: "N.Q.E.S.A", logo: "/images/partners/nqesa.jpeg" },
  {
    name: "London Educational Social & Welfare Society",
    logo: "/images/partners/london-educational-social-welfare-society.jpeg",
  },
  {
    name: "Shammama International High School",
    logo: "/images/partners/shammama.jpeg",
  },
  {
    name: "Salam International High School",
    logo: "/images/partners/Salam-International-High-School.jpg",
  },
];

export default function AboutUS() {
  return (
    <div
      id="about"
      className="
        overflow-x-clip
        w-full
        px-5
        wide:px-24 relative
        md:px-12
      "
    >
      <AnimatedBackground />
      <div
        className="
          flex flex-col
          min-h-svh w-full
          px-2
          wide:px-8
          md:px-4
        "
      >
        <section
          aria-labelledby="partners-heading"
          className="
            flex flex-col overflow-x-clip
            pt-4
            wide:pt-16 items-center
            md:pt-8
          "
        >
          <PartnersSlider partners={partners} />
        </section>

        <section
          aria-labelledby="about-heading"
          className="
            my-auto pb-[12vh]
            wide:pb-[16vh]
          "
        >
          <ScrollRevealHeading
            id="about-heading"
            endTrigger="#about"
            segments={[
              { text: "“Building practical " },
              { text: "skills", highlight: true },
              { text: " and digital proficiency for tomorrow’s " },
              { text: "global", highlight: true },
              { text: " leaders.”" },
            ]}
            className="
              text-3xl
              wide:text-9xl
              md:text-[85px]
            "
          />
        </section>
      </div>

      <div
        className="
          min-h-svh w-full
          px-2
          wide:px-24
          md:px-12
        "
      >
        <section
          aria-labelledby="mission-heading"
          className="
            w-fit
            mt-2 pt-4 ml-auto
            text-left
            wide:pt-16 wide:mt-8
            md:pt-8 md:mt-4
          "
        >
          <SectionTitle
            title="Beyond the Classroom :"
            highlight={["Classroom"]}
            subtitle="Our Full Range of Services"
          />
          {/* <h2
            id="mission-heading"
            className="
              text-2xl
              wide:text-6xl
              md:text-5xl
            "
          >
            Beyond the{" "}
            <span
              className="
                text-[#FFC300]
              "
            >
              Classroom
            </span>
            :
          </h2> */}
          {/* <p
            className="
              text-sm
              wide:text-3xl
              md:text-xl
            "
          >
            Our Full Range of Services
          </p> */}
        </section>

        <section
          aria-labelledby="team-heading"
          className="
            mt-2 pt-2
            wide:mt-8 wide:pt-8
            md:mt-4 md:pt-4
          "
        >
          <ServicesList items={services} />
        </section>
      </div>

      <div className="h-svh">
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
