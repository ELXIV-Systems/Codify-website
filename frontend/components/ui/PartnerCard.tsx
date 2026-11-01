import Image from "next/image";

export type Partner = {
  name: string;
  logo: string;
};

export default function PartnerCard({ name, logo }: Partner) {
  const cardClass =
    "partner-card group h-full rounded-2xl border border-white/20 " +
    "bg-white/10 p-2 md:p-4 wide:p-8 backdrop-blur-md transition duration-300 " +
    "hover:-translate-y-1 hover:border-[#FFCC00]/70 hover:bg-[#FFCC00]/10 hover:backdrop-blur-lg";

  return (
    <div
      className={`
        ${cardClass}
      `}
    >
      <div
        className="
          overflow-hidden
          h-40 w-full
          bg-white
          rounded-xl
          relative
        "
      >
        <Image
          src={logo}
          alt={`${name} logo`}
          fill
          className="
            object-contain
            p-3
          "
        />
      </div>
      <h3
        className="
          mt-2
          text-center text-lg font-semibold text-white
          wide:mt-6 wide:text-2xl
          md:mt-4 md:text-xl
        "
      >
        {name}
      </h3>
    </div>
  );
}
