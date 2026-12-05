import type { Metadata } from "next";

import { LOCATION } from "@/components/location/location.config";
import SectionTitle from "@/components/ui/SectionTitle";

export const metadata: Metadata = {
  title: "Location | CODiFY",
};

const styles = {
  page: "relative flex min-h-svh flex-col px-5 pt-28 pb-10 md:px-10 lg:h-svh lg:px-16 lg:pb-12",
  titleBox: "relative mx-auto w-full max-w-6xl wide:max-w-[1500px]",
  subtitle: "text-base md:text-xl lg:text-2xl wide:text-3xl pb-2 md:pb-4 lg:pb-6",
  content:
    "relative mx-auto w-full max-w-6xl wide:max-w-[1500px] mt-6 grid min-h-0 flex-1 gap-6 md:mt-10 lg:mt-8 lg:grid-cols-[1fr_1.4fr] lg:grid-rows-[minmax(0,1fr)]",
  infoCard:
    "rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md flex flex-col gap-6 p-6 md:gap-8 md:p-8 lg:overflow-y-auto",
  label: "mb-2 text-sm text-[#FFCC00] wide:text-base",
  text: "text-white/80 wide:text-lg",
  mapCard:
    "rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md min-h-[280px] md:min-h-[360px] lg:min-h-0 overflow-hidden",
  mapFrame:
    "h-full w-full min-h-[280px] md:min-h-[360px] lg:min-h-0 [filter:invert(90%)_hue-rotate(180deg)_contrast(0.9)_saturate(0.8)] border-0",
};

export default function LocationPage() {
  const { address, hours, phone, map } = LOCATION;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(map.query)}&z=${map.zoom}&output=embed`;

  return (
    <main className={styles.page}>
      <h1 className="sr-only">Location</h1>
      <div className={styles.titleBox}>
        <SectionTitle
          title={LOCATION.title}
          highlight={LOCATION.highlight}
          subtitle={LOCATION.subtitle}
          subtitleClassName={styles.subtitle}
          toggleActions="play none none none"
        />
      </div>
      <div className={styles.content}>
        <div className={styles.infoCard}>
          <div>
            <p className={styles.label}>{address.label}</p>
            {address.lines.map((line) => (
              <p key={line} className={styles.text}>
                {line}
              </p>
            ))}
          </div>
          <div>
            <p className={styles.label}>{hours.label}</p>
            {hours.lines.map((line) => (
              <p key={line} className={styles.text}>
                {line}
              </p>
            ))}
          </div>
          <div>
            <p className={styles.label}>{phone.label}</p>
            <a
              href={`tel:${phone.value.replace(/\s/g, "")}`}
              className={styles.text}
            >
              {phone.value}
            </a>
          </div>
        </div>
        <div className={styles.mapCard}>
          <iframe
            src={mapSrc}
            title={map.title}
            loading="lazy"
            className={styles.mapFrame}
          />
        </div>
      </div>
    </main>
  );
}