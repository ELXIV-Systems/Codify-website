import Image from "next/image";

export type Partner = {
  name: string;
  logo: string;
};

export default function PartnerCard({ name, logo }: Partner) {
  const cardClass =
    "partner-card group h-full rounded-2xl border border-white/20 " +
    "bg-white/5 p-2 md:p-4 wide:p-8 backdrop-blur-md transition duration-300 " +
    "hover:-translate-y-1 hover:border-[#FFCC00]/60 hover:bg-[#FFCC00]/5 hover:backdrop-blur-lg";

  return (
    <div
      className={`
        ${cardClass}
      `}
    >
      <div
        className="
          overflow-hidden
          h-30 md:h-40 wide:h-60 w-full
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
      <p
        className="
          mt-1 md:mt-2 wide:mt-3
          text-center text-sm font-semibold text-white
          wide:text-3xl
          md:text-lg
        "
      >
        {name}
      </p>
    </div>
  );
}
