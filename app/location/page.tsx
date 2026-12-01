import type { Metadata } from "next";
import SectionTitle from "@/components/ui/SectionTitle";
import { LOCATION } from "@/components/location/location.config";

export const metadata: Metadata = {
  title: "Location | CODiFY",
};

const CONTAINER = "relative mx-auto w-full max-w-6xl wide:max-w-[1500px]";
const CARD_STYLE =
  "rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md";
const LABEL_STYLE = "mb-2 text-sm text-[#FFCC00] wide:text-base";
const TEXT_STYLE = "text-white/80 wide:text-lg";
const MAP_MIN_HEIGHT = "min-h-[280px] md:min-h-[360px] lg:min-h-0";
const MAP_FILTER =
  "[filter:invert(90%)_hue-rotate(180deg)_contrast(0.9)_saturate(0.8)]";
const SUBTITLE_SIZE =
  "text-base md:text-xl lg:text-2xl wide:text-3xl pb-2 md:pb-4 lg:pb-6";

export default function LocationPage() {
  const { address, hours, phone, map } = LOCATION;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(map.query)}&z=${map.zoom}&output=embed`;

  return (
    <main className="relative flex min-h-svh flex-col px-5 pt-28 pb-10 md:px-10 lg:h-svh lg:px-16 lg:pb-12">
      <h1 className="sr-only">Location</h1>
      <div className={CONTAINER}>
        <SectionTitle
          title={LOCATION.title}
          highlight={LOCATION.highlight}
          subtitle={LOCATION.subtitle}
          subtitleClassName={SUBTITLE_SIZE}
          toggleActions="play none none none"
        />
      </div>
      <div
        className={`${CONTAINER} mt-6 grid min-h-0 flex-1 gap-6 md:mt-10 lg:mt-8 lg:grid-cols-[1fr_1.4fr] lg:grid-rows-[minmax(0,1fr)]`}
      >
        <div
          className={`${CARD_STYLE} flex flex-col gap-6 p-6 md:gap-8 md:p-8 lg:overflow-y-auto`}
        >
          <div>
            <p className={LABEL_STYLE}>{address.label}</p>
            {address.lines.map((line) => (
              <p key={line} className={TEXT_STYLE}>
                {line}
              </p>
            ))}
          </div>
          <div>
            <p className={LABEL_STYLE}>{hours.label}</p>
            {hours.lines.map((line) => (
              <p key={line} className={TEXT_STYLE}>
                {line}
              </p>
            ))}
          </div>
          <div>
            <p className={LABEL_STYLE}>{phone.label}</p>
            <a
              href={`tel:${phone.value.replace(/\s/g, "")}`}
              className={TEXT_STYLE}
            >
              {phone.value}
            </a>
          </div>
        </div>
        <div className={`${CARD_STYLE} ${MAP_MIN_HEIGHT} overflow-hidden`}>
          <iframe
            src={mapSrc}
            title={map.title}
            loading="lazy"
            className={`h-full w-full ${MAP_MIN_HEIGHT} ${MAP_FILTER} border-0`}
          />
        </div>
      </div>
    </main>
  );
}
