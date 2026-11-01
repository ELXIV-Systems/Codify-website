import type { Metadata } from "next";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import {Partner} from "@/components/ui/PartnerCard";
import PartnersSlider from "@/components/ui/PartnersSlider";

export const metadata: Metadata = {
  title: "About Us | Netify Academy",
  description: "Learn about Netify Academy, our mission, and our team.",
};

const partners: Partner[] = [
  {name: "Readers Zone", logo: "/images/readerszone.jpeg"},
  {name: "N.Q.E.S.A", logo: "/images/nqesa.jpeg"},
  {name: "London Educational Social & Welfare Society", logo: "/images/london-educational-social-welfare-society.jpeg"},
  {name: "Shammama International High School", logo: "/images/shammama.jpeg"},
]

export default function AboutUsUS() {
  return (
    <main
      className="
        min-h-dvh min-w-svh pt-2 md:pt-4 wide:pt-8
      "
    >
      <AnimatedBackground />

      <section className="flex flex-col items-center overflow-x-clip" aria-labelledby="partners-heading">
        <h2 className="text-4xl" id="partners-heading">Our Partners</h2>
        <PartnersSlider partners={partners} />
      </section>

      <section aria-labelledby="about-heading">
        <h1 id="about-heading">About Us</h1>
        <p>a b c d e f g h i j k l m n o p q r s t u v w x y z</p>
      </section>
      <section aria-labelledby="mission-heading">
        <h2 id="mission-heading">Our mission</h2>
        <p>1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20</p>
      </section>
      <section aria-labelledby="team-heading">
        <h2 id="team-heading">Our Team</h2>
        <p>A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</p>
        <ul>
          <li>
            <article>
              <h3>abcdefghijklmnopqrstuvwxyz</h3>
              <p>123456789</p>
            </article>
          </li>
        </ul>
      </section>
    </main>
  );
}
