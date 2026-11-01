"use client";
import PartnerCard, { Partner } from "./PartnerCard";

export default function PartnersSlider({ partners }: { partners: Partner[] }) {
  return (
    <div className="md:w-1/2 w-[85%] mx-auto lg:w-1/4">
      <ul
        className="
          grid grid-cols-1 overflow-hidden
        "
      >
        {partners.map((partner) => (
          <li
            key={partner.name}
            className="
              col-start-1 row-start-1
            "
          >
            <PartnerCard name={partner.name} logo={partner.logo} />
          </li>
        ))}
      </ul>
    </div>
  );
}
