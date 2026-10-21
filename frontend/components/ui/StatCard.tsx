type StatCardProps = {
  value: string;
  label: string;
};

export default function StatCard({ value, label }: StatCardProps) {
  return (
    <div
      className="group relative flex w-full max-w-xs flex-col items-center justify-center rounded-3xl border border-white/20 bg-linear-to-r from-[#C40461]/20 via-[#FFCC00]/20 to-[#C40461]/20 px-8 pt-20 pb-8 text-center backdrop-blur-[2px] transition-all duration-100 active:border-2 active:border-[#C40461]/50 landscape:w-36 md:landscape:w-72 landscape:min-w-36 landscape:h-[140px] md:landscape:h-[220px] landscape:px-4  landscape:pt-6 landscape:pb-1 md:w-80 md:max-w-sm md:min-w-0 md:px-10 md:pt-24 md:pb-10 md:hover:border-2 md:hover:border-[#C40461]/50"
    >
      <span
        className="absolute top-8 flex h-[120px] w-[120px] items-center justify-center rounded-full border border-transparent text-4xl transition-all duration-100 ease-out group-active:-translate-y-[5%] group-active:text-[#FFCC00] landscape:h-[80px] landscape:w-[80px] landscape:text-3xl md:landscape:text-6xl md:h-[130px] md:w-[130px] md:text-7xl md:group-hover:-translate-y-[5%] md:group-hover:text-[#FFCC00]"
      >
        {value}
      </span>

      <span className="mt-2 md:mt-8 text-base text-white/90 landscape:text-sm md:landscape:text-2xl">
        {label}
      </span>
    </div>
  );
}

