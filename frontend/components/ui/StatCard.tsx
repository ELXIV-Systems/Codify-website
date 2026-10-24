type StatCardProps = {
  value: string;
  label: string;
};

export default function StatCard({ value, label }: StatCardProps) {
  return (
    <div
      className="
        flex flex-col
        w-full max-w-xs
        px-8 pt-20 pb-8
        text-center
        bg-linear-to-r from-[#C40461]/20 via-[#FFCC00]/20 to-[#C40461]/20
        rounded-3xl border border-white/20
        transition-all
        group relative items-center justify-center backdrop-blur-[2px] duration-100 
        landscape:h-[140px] landscape:w-36 landscape:min-w-36 landscape:px-4 landscape:pt-6 landscape:pb-0.5 
        md:w-80 md:max-w-sm md:px-10 md:pt-24 md:pb-20 md:landscape:h-[180px] md:landscape:w-52
        lg:landscape:h-[220px] lg:landscape:w-72
        wide:landscape:h-[260px] wide:landscape:w-92 wide:landscape:max-w-md wide:landscape:px-12 wide:landscape:pt-28 wide:landscape:pb-12
      "
    >
      <span
        className="
          flex
          h-[120px] w-[120px]
          text-3xl
          rounded-full border border-transparent
          transition-all
          absolute top-3 items-center justify-center duration-100 ease-out 
          group-active:-translate-y-[5%] group-active:text-[#FFCC00] landscape:h-[80px] landscape:w-[80px] landscape:text-3xl 
          md:h-[130px] md:w-[130px] md:text-5xl md:top-5 md:group-hover:-translate-y-[5%] md:group-hover:text-[#FFCC00] md:landscape:text-5xl
          lg:text-7xl lg:top-9 lg:landscape:text-6xl
          wide:landscape:text-8xl
        "
      >
        {value}
      </span>

      <span
        className="
          mt-6
          text-base text-white/90
          landscape:text-[12px] wide:landscape:text-[28px]
          md:pt-4 md:lg:mt-7 md:landscape:text-[16px]
          lg:mt-8 lg:landscape:text-[20px]
        "
      >
        {label}
      </span>
    </div>
  );
}
