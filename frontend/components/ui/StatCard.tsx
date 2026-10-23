type StatCardProps = {
  value: string;
  label: string;
};

export default function StatCard({ value, label }: StatCardProps) {
  return (
    <div
      className="group relative flex w-full max-w-xs flex-col items-center justify-center rounded-3xl border border-white/20 bg-linear-to-r from-[#C40461]/20 via-[#FFCC00]/20 to-[#C40461]/20 px-8 pt-20 pb-8 text-center backdrop-blur-[2px] transition-all duration-100 landscape:w-36 md:landscape:w-52 lg:landscape:w-72 landscape:min-w-36 landscape:h-[140px] md:landscape:h-[180px] lg:landscape:h-[220px] landscape:px-4  landscape:pt-6 landscape:pb-0.5 md:w-80 md:max-w-sm md:min-w-0 md:px-10 md:pt-24 md:pb-10 wide:max-w-md wide:px-12 wide:pt-28 wide:pb-12"
    >
      <span
        className="absolute top-3 md:top-5 lg:top-9 flex h-[120px] w-[120px] items-center justify-center rounded-full border border-transparent transition-all duration-100 ease-out group-active:-translate-y-[5%] group-active:text-[#FFCC00] landscape:h-[80px] landscape:w-[80px] landscape:text-3xl md:landscape:text-5xl lg:landscape:text-6xl md:h-[130px] md:w-[130px] text-3xl md:text-5xl lg:text-7xl md:group-hover:-translate-y-[5%] md:group-hover:text-[#FFCC00] wide:text-8xl"
      >
        {value}
      </span>

      <span className="mt-6 md:lg:mt-7 lg:mt-8 md:pt-4 text-base text-white/90 landscape:text-[12px] md:landscape:text-[16px] lg:landscape:text-[20px] wide:text-lg">
        {label}
      </span>
    </div>
  );
}

