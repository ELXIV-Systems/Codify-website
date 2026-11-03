import type { Metadata } from "next";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import { Partner } from "@/components/ui/PartnerCard";
import PartnersSlider from "@/components/ui/PartnersSlider";
import ScrollRevealHeading from "@/components/ui/ScrollRevealHeading";

export const metadata: Metadata = {
  title: "About Us | Netify Academy",
  description: "Learn about Netify Academy, our mission, and our team.",
};

const partners: Partner[] = [
  { name: "Readers Zone", logo: "/images/readerszone.jpeg" },
  { name: "N.Q.E.S.A", logo: "/images/nqesa.jpeg" },
  {
    name: "London Educational Social & Welfare Society",
    logo: "/images/london-educational-social-welfare-society.jpeg",
  },
  { name: "Shammama International High School", logo: "/images/shammama.jpeg" },
  { name: "Salam International High School", logo: "/images/Salam-International-High-School.jpg" },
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
        className="flex flex-col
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
            my-auto pb-[12vh] wide:pb-[16vh]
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
              text-3xl md:text-6xl wide:text-9xl
            "
          />
        </section>
      </div>

      <div
        className="
          min-h-svh w-full max-w-6xl
          mx-auto px-2
          wide:px-8
          md:px-4
        "
      >
        <section
          aria-labelledby="mission-heading"
          className="
            mt-2 pt-4
            text-right
            wide:pt-16 wide:mt-8
            md:w-1/2 md:pt-8 md:ml-auto md:mt-4
          "
        >
          <h2
            id="mission-heading"
            className="
              text-2xl
              wide:text-6xl
              md:text-4xl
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
          </h2>
          <p>Our Full Range of Services</p>
        </section>

        <section aria-labelledby="team-heading">
          <ul
            className="
              grid grid-cols-1
              mt-2
              gap-4 wide:mt-8
              md:mt-4
            "
          >
            <li
              className="
                pb-4
                border-b border-white/30
                group
              "
            >
              <article
                className="
                  transition-transform
                  group-hover:translate-x-2 duration-300
                "
              >
                <h3>01 xyz</h3>
                <p>a b c d e f g h i j k l m n o p q r s t u v w x y z</p>
              </article>
            </li>
            <li
              className="
                pb-4
                border-b border-white/30
                group
              "
            >
              <article
                className="
                  transition-transform
                  group-hover:translate-x-2 duration-300
                "
              >
                <h3>02 xyz</h3>
                <p>a b c d e f g h i j k l m n o p q r s t u v w x y z</p>
              </article>
            </li>
            <li
              className="
                pb-4
                border-b border-white/30
                group
              "
            >
              <article
                className="
                  transition-transform
                  group-hover:translate-x-2 duration-300
                "
              >
                <h3>03 xyz</h3>
                <p>a b c d e f g h i j k l m n o p q r s t u v w x y z</p>
              </article>
            </li>
            <li
              className="
                pb-4
                border-b border-white/30
                group
              "
            >
              <article
                className="
                  transition-transform
                  group-hover:translate-x-2 duration-300
                "
              >
                <h3>04 xyz</h3>
                <p>a b c d e f g h i j k l m n o p q r s t u v w x y z</p>
              </article>
            </li>
            <li
              className="
                pb-4
                border-b border-white/30
                group
              "
            >
              <article
                className="
                  transition-transform
                  group-hover:translate-x-2 duration-300
                "
              >
                <h3>05 xyz</h3>
                <p>a b c d e f g h i j k l m n o p q r s t u v w x y z</p>
              </article>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
