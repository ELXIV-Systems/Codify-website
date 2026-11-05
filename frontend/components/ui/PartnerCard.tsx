import Image from "next/image";

export type Partner = {
  name: string;
  logo: string;
};

export default function PartnerCard({ name, logo }: Partner) {
    return (
    <div
      className={`
        h-full
        p-1
        bg-white/5
        rounded-2xl border border-white/20
        wide:p-3 backdrop-blur-md transition duration-300 partner-card group hover:border-[#FFCC00]/60 hover:bg-[#FFCC00]/5 hover:backdrop-blur-lg
        md:p-2
      `}
    >
      <div
        className="
          overflow-hidden
          h-30 w-full
          bg-white
          rounded-xl
          wide:h-50 relative
          md:h-40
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
          mt-1
          text-center text-sm font-semibold text-white
          wide:mt-3 wide:text-3xl
          md:mt-2 md:text-lg
        "
      >
        {name}
      </p>
    </div>
  );
}
