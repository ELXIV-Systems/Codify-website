import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Abut Us | Netify Academy",
  description: "Learn about Netify Academy, our mission, and our team.",
};

export default function AboutUs() {
  return (
    <main
      style={{
        background: `
          radial-gradient(60% 50% at 12% 95%, #6007B155 0%, transparent 70%),
          radial-gradient(50% 45% at 90% 8%, #C4046140 0%, transparent 70%),
          radial-gradient(40% 35% at 50% 55%, #FF8A0012 0%, transparent 70%),
          #0F0B0A`,
      }}
      className="
        min-h-dvh min-w-svh
      "
    >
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
