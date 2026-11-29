import type { Metadata } from "next";
import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";
import { CONTACT } from "@/components/contact/contact.config";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | CODiFY",
  description: "Send us a message and our team will get back to you soon.",
};

export default function ContactUsPage() {
  return (
    <main className="min-h-svh px-6 pt-28 pb-16 text-white md:px-12">
      <AnimatedBackground />
      <h1 className="sr-only">Contact Us</h1>
      <div className="mx-auto flex max-w-6xl flex-col gap-12 md:flex-row md:items-start md:gap-16">
        <section className="flex flex-1 flex-col gap-8">
          <SectionTitle
            title={CONTACT.title}
            highlight={CONTACT.highlight}
            subtitle={CONTACT.subtitle}
            subtitleClassName="text-lg text-white/70 md:text-xl lg:text-2xl"
          />
          <div className="flex flex-col gap-3 text-lg">
            <p>
              <span className="text-white/60">{CONTACT.phone.label}: </span>
              <a href={`tel:${CONTACT.phone.value.replace(/\s/g, "")}`}>
                {CONTACT.phone.value}
              </a>
            </p>
            <Link href={CONTACT.location.href} className="text-[#FFCC00]">
              {CONTACT.location.label}
            </Link>
          </div>
        </section>
        <section className="flex-1">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md">
          <ContactForm/>
          </div>
        </section>
      </div>
    </main>
  );
}
