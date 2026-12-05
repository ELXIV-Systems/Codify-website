import type { Metadata } from "next";
import Link from "next/link";

import ContactForm from "@/components/contact/ContactForm";
import { CONTACT } from "@/components/contact/contact.config";
import SectionTitle from "@/components/ui/SectionTitle";

export const metadata: Metadata = {
  title: "Contact Us | CODiFY",
  description: "Send us a message and our team will get back to you soon.",
};

const styles = {
  page: "min-h-svh px-6 pt-28 pb-16 text-white md:px-12",
  layout:
    "mx-auto flex max-w-6xl flex-col gap-12 md:flex-row md:items-start md:gap-16",
  infoSection: "flex flex-1 flex-col gap-8",
  subtitle: "text-lg text-white/70 md:text-xl lg:text-2xl",
  details: "flex flex-col gap-3 text-lg",
  label: "text-white/60",
  location: "text-[#FFCC00]",
  formSection: "flex-1",
  formCard:
    "rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md",
};

export default function ContactUsPage() {
  return (
    <main className={styles.page}>
      <h1 className="sr-only">Contact Us</h1>
      <div className={styles.layout}>
        <section className={styles.infoSection}>
          <SectionTitle
            title={CONTACT.title}
            highlight={CONTACT.highlight}
            subtitle={CONTACT.subtitle}
            subtitleClassName={styles.subtitle}
          />
          <div className={styles.details}>
            <p>
              <span className={styles.label}>{CONTACT.phone.label}: </span>
              <a href={`tel:${CONTACT.phone.value.replace(/\s/g, "")}`}>
                {CONTACT.phone.value}
              </a>
            </p>
            <Link href={CONTACT.location.href} className={styles.location}>
              {CONTACT.location.label}
            </Link>
          </div>
        </section>
        <section className={styles.formSection}>
          <div className={styles.formCard}>
            <ContactForm />
          </div>
        </section>
      </div>
    </main>
  );
}