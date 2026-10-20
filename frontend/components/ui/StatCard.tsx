// type StatCardProps = {
// value: string;
// label: string;
// };

// export default function StatCard({ value, label }: StatCardProps) {
// return ( <div
//    className="group relative flex w-full max-w-xs flex-col items-center justify-center rounded-3xl border border-white/20 bg-linear-to-r from-[#C40461]/20 via-[#FFCC00]/20 to-[#C40461]/20 px-8 pt-20 pb-8 text-center backdrop-blur-[2px] transition-all duration-100 active:border-2 active:border-[#C40461]/50 md:w-72 md:hover:border-2 md:hover:border-[#C40461]/50"
//  >
// {/* دایره و عدد */} <span
//      className="absolute top-0 flex h-[120px] w-[120px] items-center justify-center rounded-full border border-transparent text-4xl transition-all duration-100 ease-out group-active:-translate-y-[5%] group-active:text-[#FFCC00] md:text-6xl md:group-hover:-translate-y-[5%] md:group-hover:text-[#FFCC00]"
//    >
// {value} </span>

//   {/* متن توضیحی */}
//   <span className="mt-2 text-base text-white/90 md:text-lg">
//     {label}
//   </span>
// </div>

// );
// }


type StatCardProps = {
  value: string;
  label: string;
};

export default function StatCard({ value, label }: StatCardProps) {
  return (
    <div
      className="group relative flex w-full max-w-xs flex-col items-center justify-center rounded-3xl border border-white/20 bg-linear-to-r from-[#C40461]/20 via-[#FFCC00]/20 to-[#C40461]/20 px-8 pt-20 pb-8 text-center backdrop-blur-[2px] transition-all duration-100 active:border-2 active:border-[#C40461]/50 landscape:w-36 landscape:min-w-36 landscape:h-[140px] landscape:px-4  landscape:pt-6 landscape:pb-1 md:w-72 md:max-w-xs md:min-w-0 md:px-8 md:pt-20 md:pb-8 md:hover:border-2 md:hover:border-[#C40461]/50"
    >
      <span
        className="absolute top-0 flex h-[120px] w-[120px] items-center justify-center rounded-full border border-transparent text-4xl transition-all duration-100 ease-out group-active:-translate-y-[5%] group-active:text-[#FFCC00] landscape:h-[80px] landscape:w-[80px] landscape:text-3xl md:h-[120px] md:w-[120px] md:text-6xl md:group-hover:-translate-y-[5%] md:group-hover:text-[#FFCC00]"
      >
        {value}
      </span>

      <span className="mt-2 text-base text-white/90 landscape:text-sm md:text-lg">
        {label}
      </span>
    </div>
  );
}

